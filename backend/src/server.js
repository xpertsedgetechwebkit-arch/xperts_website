import 'dotenv/config';
import { createHmac } from 'node:crypto';
import { createApp } from './app.js';
import { createLeadRepository } from './db.js';
import { createMsg91Verifier } from './msg91.js';

// Sends a lead to HRMS only after the existing Supabase write succeeds.
// Secrets remain in the website backend environment and never reach the browser.
function createHrmsLeadDelivery(url, secret) {
  const endpoint = String(url || '').trim();
  const signingSecret = String(secret || '').trim();

  // Existing Supabase/Web3Forms behavior is unchanged until the integration is configured.
  if (!endpoint && !signingSecret) return async () => ({ skipped: true });

  const isHttps = /^https:\/\//.test(endpoint);
  const isLocalDevelopmentUrl = /^http:\/\/(127\.0\.0\.1|localhost)(?::\d+)?(?:\/|$)/.test(endpoint);
  const validEndpoint = isHttps || (process.env.NODE_ENV !== 'production' && isLocalDevelopmentUrl);
  if (!validEndpoint || signingSecret.length < 32) {
    throw new Error('Set a HTTPS HRMS_LEADS_URL (or localhost HTTP only in development) and a 32+ character HRMS_LEADS_SIGNING_SECRET.');
  }

  return async lead => {
    const payload = JSON.stringify({
      leadId: lead.leadId,
      name: lead.name,
      email: lead.email,
      phone: lead.phone || '',
      course: lead.course || '',
      formType: lead.formType,
      message: lead.message || '',
      landingPage: lead.attribution?.landing_page || '',
    });
    const timestamp = String(Math.floor(Date.now() / 1000));
    const signature = createHmac('sha256', signingSecret)
      .update(`${timestamp}.`)
      .update(payload)
      .digest('hex');
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-XE-Timestamp': timestamp,
        'X-XE-Signature': signature,
      },
      body: payload,
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`HRMS lead delivery failed (${response.status}).`);
  };
}

const port = Number(process.env.PORT || 3001);
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',').map(s => s.trim()).filter(Boolean);
const rateLimitMax = Number(process.env.RATE_LIMIT_MAX || 30);

if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
if (!allowedOrigins.length) throw new Error('Set ALLOWED_ORIGINS before starting the API');
if (!Number.isInteger(rateLimitMax) || rateLimitMax < 1 || rateLimitMax > 1000) throw new Error('Invalid RATE_LIMIT_MAX');

const repository = createLeadRepository(process.env.DATABASE_URL);
const otpRequired = process.env.MSG91_OTP_REQUIRED === 'true';
const verifyOtpAccessToken = otpRequired
  ? createMsg91Verifier({ authKey: process.env.MSG91_AUTHKEY })
  : undefined;
const deliverLead = createHrmsLeadDelivery(
  process.env.HRMS_LEADS_URL,
  process.env.HRMS_LEADS_SIGNING_SECRET
);
const app = createApp({ ...repository, allowedOrigins, rateLimitMax, otpRequired, verifyOtpAccessToken, deliverLead });
const server = app.listen(port, '127.0.0.1', () => {
  console.log(`XpertsEdge Leads API listening on 127.0.0.1:${port}`);
});

function stop() {
  server.close(() => repository.close().finally(() => process.exit(0)));
  setTimeout(() => process.exit(1), 10000).unref();
}
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
