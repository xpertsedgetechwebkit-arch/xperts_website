'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, BriefcaseBusiness,
  CalendarDays, Check, CheckCircle2, ChevronDown, ClipboardCheck,
  ClipboardList, Code2, FileCode2, FileText, GitBranch,
  GraduationCap, Layers3, Laptop, MonitorCheck, MousePointerClick,
  Rocket, SearchCheck, ShieldCheck, Terminal, Workflow, Globe2,
} from 'lucide-react'
import { submitContactOrDemoLead } from '@/lib/leadSubmission'
import { filterEmail, filterName, filterPhone, formatPhoneWithCode } from '@/lib/formFilters'

const benefits = [
  { title: 'Simple Learning', description: 'Start with testing fundamentals and JavaScript basics before writing Playwright scripts.', icon: BookOpen },
  { title: 'Expert Trainers', description: 'Learn Playwright concepts with guidance and practical testing exercises.', icon: GraduationCap },
  { title: 'Live Practice', description: 'Write test cases, run browser tests and investigate results during training.', icon: Laptop },
  { title: 'JavaScript Training', description: 'Build the programming foundation required to learn Playwright automation.', icon: Code2 },
  { title: 'Real-Time Projects', description: 'Work on practical browser, API and framework testing tasks.', icon: MonitorCheck },
  { title: 'Interview Support', description: 'Practise coding questions, technical interviews and project explanations.', icon: ClipboardCheck },
  { title: 'Placement Assistance', description: 'Get guidance with resume preparation and your job search.', icon: BadgeCheck },
] as const

const modules = [
  { number: '01', title: 'Software Testing & Playwright Basics', icon: BookOpen, tone: 'green', description: 'Learn testing fundamentals and set up Playwright for browser testing.', items: ['Software testing basics', 'Manual and automation testing', 'Introduction to Playwright', 'Playwright features', 'Installing Playwright', 'Browser testing basics'] },
  { number: '02', title: 'JavaScript for Playwright', icon: Code2, tone: 'cyan', description: 'Practise the language features used to write automation tests.', items: ['JavaScript basics', 'Variables and data types', 'Operators and conditions', 'Loops and functions', 'Arrays and objects', 'Promises', 'Async and await'] },
  { number: '03', title: 'Playwright with JavaScript & TypeScript', icon: FileCode2, tone: 'lime', description: 'Write test scripts and work with typed code, selectors and browser actions.', items: ['TypeScript basics', 'Variables and data types', 'Classes and objects', 'Writing test scripts', 'Browser and page actions', 'Locators and selectors', 'Working with web elements'] },
  { number: '04', title: 'End-to-End Browser Testing', icon: MonitorCheck, tone: 'green', description: 'Automate common website actions and check complete user journeys.', items: ['Open and close browsers', 'Buttons, text boxes and dropdowns', 'Mouse and keyboard actions', 'Alerts and frames', 'Multiple tabs', 'File upload and download', 'Screenshots', 'Checking test results'] },
  { number: '05', title: 'Playwright Framework Development', icon: Layers3, tone: 'cyan', description: 'Create organised test suites with reusable code and test data.', items: ['Framework fundamentals', 'Page Object Model (POM)', 'Test cases and suites', 'Fixtures and hooks', 'Reusable code', 'Data-driven testing', 'Test reports', 'Debugging test errors'] },
  { number: '06', title: 'Playwright API Testing', icon: Globe2, tone: 'lime', description: 'Test HTTP endpoints and inspect API request/response behaviour.', items: ['API testing fundamentals', 'HTTP methods and status codes', 'GET, POST, PUT and DELETE', 'Send API requests', 'Check API responses', 'API login and access', 'Write API test cases'] },
  { number: '07', title: 'Advanced Playwright Training', icon: Workflow, tone: 'green', description: 'Expand test coverage and learn the workflows used by automation teams.', items: ['Cross-browser testing', 'Parallel testing', 'Dynamic web pages', 'Network requests', 'Investigating script errors', 'Test reports', 'Git basics', 'CI/CD basics'] },
  { number: '08', title: 'Real-Time Project Training', icon: Rocket, tone: 'cyan', description: 'Apply learning in a structured testing project from requirements to reporting.', items: ['Understand project requirements', 'Create test cases', 'Write automated scripts', 'Build a test framework', 'Run test suites', 'Find and report bugs', 'Create test reports'] },
] as const

const stack = [
  { title: 'JavaScript', description: 'Functions, objects, promises and async programming for test scripts.', icon: Code2 },
  { title: 'TypeScript', description: 'Typed automation scripts, classes and reusable code.', icon: FileCode2 },
  { title: 'Playwright Test', description: 'Browser actions, test suites, locators and built-in assertions.', icon: MonitorCheck },
  { title: 'API & CI/CD', description: 'HTTP testing, Git basics, reporting and continuous integration.', icon: Workflow },
] as const

const practices = [
  { icon: MousePointerClick, tag: 'E2E TESTING', title: 'User Journey Automation', description: 'Automate common website flows across forms, buttons and navigation.' },
  { icon: SearchCheck, tag: 'BROWSER ACTIONS', title: 'Locators & Dynamic Pages', description: 'Find elements, handle dynamic UI and interact with multiple tabs.' },
  { icon: ClipboardList, tag: 'TEST FRAMEWORKS', title: 'Page Object Model', description: 'Build reusable page classes, fixtures, hooks and data-driven tests.' },
  { icon: Globe2, tag: 'API TESTING', title: 'REST API Verification', description: 'Make HTTP requests and validate status codes and responses.' },
  { icon: ShieldCheck, tag: 'CROSS-BROWSER', title: 'Browser Compatibility', description: 'Run checks on Chromium, Firefox and WebKit-based browsers.' },
  { icon: FileText, tag: 'REPORTING', title: 'Execution & Bug Reports', description: 'Run tests, collect screenshots and investigate failures.' },
] as const

const audience = [
  ['Freshers', 'Start with testing and JavaScript basics to build career-ready skills.'],
  ['College Students', 'Build practical testing experience before starting your career.'],
  ['Manual Testers', 'Learn Playwright to move from manual checks to automation.'],
  ['Working Professionals', 'Develop modern browser and API testing capabilities.'],
  ['Automation Testers', 'Add another automation tool to your current testing skill set.'],
  ['Career Switchers', 'Enter software testing through structured beginner-friendly training.'],
] as const

const placement = [
  ['Resume Help', 'Present Playwright, JavaScript and testing projects clearly.'],
  ['Technical Interview Practice', 'Prepare to explain locators, assertions, browsers and API testing.'],
  ['Mock Interviews', 'Practise answering questions and describing real tasks.'],
  ['Coding Practice', 'Strengthen JavaScript, TypeScript and automation basics.'],
  ['Project Guidance', 'Learn to communicate framework structure and testing outcomes.'],
  ['Job Search Support', 'Explore suitable software testing and automation roles.'],
] as const

const careers = [
  'Playwright Automation Tester', 'Automation Test Engineer', 'Software Test Engineer',
  'QA Automation Engineer', 'Software Testing Analyst', 'End-to-End Test Engineer',
  'JavaScript Automation Tester',
] as const

const comparison = [
  ['Developed by', 'Microsoft', 'Selenium Project'],
  ['Languages', 'JavaScript, TypeScript, Python, Java, .NET', 'Java, Python, JavaScript, C# and others'],
  ['Browser support', 'Chromium, Firefox, WebKit', 'Chrome, Firefox, Safari, Edge and others'],
  ['Waiting', 'Built-in auto-waiting', 'Explicit / implicit wait APIs'],
  ['API testing', 'Built-in API request testing', 'Additional tools commonly used'],
  ['Parallel testing', 'Supported', 'Supported'],
  ['Typical focus', 'Modern end-to-end web testing', 'Browser automation'],
] as const

const faqs = [
  ['Which is the best Playwright automation course in Chennai?', 'Look for JavaScript, TypeScript, API testing, practical projects and trainer guidance. XpertsEdge Technologies offers Playwright training focused on practical learning.'],
  ['Where can I learn Playwright automation testing in Chennai?', 'XpertsEdge Technologies offers Playwright training covering coding, browser testing, API testing and test framework building.'],
  ['What is the fee for Playwright training in Chennai?', 'Fees depend on the course plan and training hours. Contact the team for current fees and batch details.'],
  ['How long does it take to learn Playwright automation?', 'Duration depends on your coding experience and time spent practising. Beginners may need more time for JavaScript fundamentals.'],
  ['Does Playwright training include placement assistance?', 'Available support may include resume guidance, mock interviews and job-search preparation. Placement assistance does not guarantee employment.'],
  ['Is Playwright suitable for beginners and freshers?', 'Yes. Start with testing fundamentals and JavaScript before writing Playwright scripts.'],
  ['Should I learn JavaScript before learning Playwright?', 'Basic JavaScript knowledge is helpful. Learn variables, functions, arrays, objects, promises and async programming.'],
  ['What topics are covered in a Playwright automation course?', 'The course covers JavaScript, TypeScript, browser testing, API testing, end-to-end tests, framework development and projects.'],
  ['What are the requirements to learn Playwright?', 'Basic computer knowledge and interest in software testing are enough to get started. JavaScript knowledge helps, but beginners can learn it during training.'],
  ['How can I become a Playwright automation tester in Chennai?', 'Learn testing basics, JavaScript and TypeScript, practise Playwright, build projects and prepare for technical interviews.'],
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="wd-eyebrow"><span className="wd-pulse-dot" />{children}</span>
}
function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="wd-section-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
}

function PlaywrightLeadForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [mode, setMode] = useState('Classroom')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const leadId = useRef<string | null>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    setMessage('')
    setSubmitting(true)
    try {
      leadId.current ||= crypto.randomUUID()
      const delivery = await submitContactOrDemoLead({
        name: name.trim(),
        email: email.trim(),
        phone: formatPhoneWithCode(phone),
        course: 'Playwright Automation Testing',
        subject: 'Playwright Automation Course in Chennai enquiry',
        message: `Playwright course enquiry. Preferred learning mode: ${mode}. Please share current fees, duration, batch timings, Playwright JavaScript/TypeScript syllabus, browser and API testing projects and placement support.`,
      }, 'registration', leadId.current)
      try {
        sessionStorage.setItem('xpertsedge_thank_you_v1', JSON.stringify({
          source: 'registration', notice: delivery.notice, createdAt: Date.now(),
        }))
        sessionStorage.setItem('reg_popup_seen', '1')
      } catch {
        setMessage('Your enquiry was submitted successfully. Our team will contact you soon.')
        return
      }
      router.replace('/thank-you')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to submit your enquiry. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return <form className="wd-lead-form" onSubmit={submit}>
    <h3>Talk to Our Playwright Course Advisor</h3>
    <p>Ask about JavaScript, TypeScript, Playwright, API testing, fees and upcoming batches.</p>
    <label htmlFor="pw-name">Full name</label>
    <input id="pw-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={150}
      value={name} onChange={event => setName(filterName(event.target.value))} placeholder="Enter your full name" />
    <label htmlFor="pw-email">Email address</label>
    <input id="pw-email" name="email" type="email" autoComplete="email" required maxLength={254}
      value={email} onChange={event => setEmail(filterEmail(event.target.value))} placeholder="you@example.com" />
    <label htmlFor="pw-phone">Mobile number</label>
    <div className="wd-phone-field"><span>+91</span><input id="pw-phone" name="phone" type="tel" autoComplete="tel-national"
      required inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" maxLength={10}
      value={phone} onChange={event => setPhone(filterPhone(event.target.value))} placeholder="9876543210" /></div>
    <fieldset className="wd-mode"><legend>Preferred learning mode</legend>
      <label><input type="radio" name="pw-mode" checked={mode === 'Classroom'} onChange={() => setMode('Classroom')} /> Classroom</label>
      <label><input type="radio" name="pw-mode" checked={mode === 'Online'} onChange={() => setMode('Online')} /> Online</label>
    </fieldset>
    {message && <p className="wd-form-message" role="status" aria-live="polite">{message}</p>}
    <button className="wd-primary wd-form-button" type="submit" disabled={submitting}>
      {submitting ? 'Submitting securely…' : 'Request Playwright Course Details'} <ArrowRight size={17}/>
    </button>
    <small>We will contact you about XpertsEdge training. The existing MSG91 OTP verification is used when enabled in the website configuration.</small>
  </form>
}

export default function PlaywrightTrainingLanding() {
  // Prevent the timed global popup from obscuring this page's own form;
  // shared registration and lead validation code remain unchanged.
  useEffect(() => {
    try { sessionStorage.setItem('reg_popup_seen', '1') } catch { /* Storage may be disabled. */ }
  }, [])

  return <main className="wd-page pw-page">
    <section className="wd-hero wd-grid-pattern">
      <div className="wd-orb wd-orb-one" aria-hidden="true"/><div className="wd-orb wd-orb-two" aria-hidden="true"/>
      <div className="wd-container wd-hero-grid">
        <div className="wd-hero-content">
          <Eyebrow>PLAYWRIGHT · TYPESCRIPT · JAVASCRIPT · API TESTING</Eyebrow>
          <nav className="wd-breadcrumb" aria-label="Breadcrumb"><span>Training Services</span><span>/</span><span>Playwright Automation</span></nav>
          <h1>Playwright Automation<br/><span>Course in Chennai</span></h1>
          <p className="wd-hero-lead">Learn modern browser automation, API testing and reusable test frameworks with Playwright at XpertsEdge Technologies.</p>
          <p className="wd-hero-copy">Start with testing and JavaScript fundamentals, then move to TypeScript, cross-browser testing, fixtures, Page Object Model and practical projects. Designed for freshers, manual testers and working professionals.</p>
          <div className="wd-hero-actions">
            <a href="#pw-syllabus" className="wd-primary">Explore Playwright Syllabus <ArrowRight size={18}/></a>
            <a href="#enquire" className="wd-secondary">Talk to a Course Advisor <ArrowUpRight size={17}/></a>
          </div>
          <div className="wd-hero-metrics">
            <span><CheckCircle2 size={16}/> Practical Coding</span>
            <span><MonitorCheck size={16}/> Multi-Browser Testing</span>
            <span><BadgeCheck size={16}/> Interview Support</span>
          </div>
        </div>
        <div className="wd-hero-visual" aria-label="Illustrative Playwright TypeScript test code">
          <div className="wd-terminal-top"><span><i/><i/><i/></span><b>playwright-lab / test-workspace</b><span>● DEMO</span></div>
          <div className="wd-terminal-tabs" aria-hidden="true"><span><FileCode2 size={14}/> login.spec.ts</span><small>TYPESCRIPT · PLAYWRIGHT</small></div>
          <div className="wd-terminal-body" aria-hidden="true">
            <div className="wd-code-line"><span>01</span><code><em>// A simple Playwright browser test</em></code></div>
            <div className="wd-code-line"><span>02</span><code><b>import</b> {'{ test, expect }'}</code></div>
            <div className="wd-code-line"><span>03</span><code>  from &apos;@playwright/test&apos;;</code></div>
            <div className="wd-code-line"><span>04</span><code>test(&apos;login&apos;, async ({'{ page }'}) =&gt; {'{'}</code></div>
            <div className="wd-code-line"><span>05</span><code>  await page.goto(baseUrl);</code></div>
            <div className="wd-code-line"><span>06</span><code>  await page.getByRole(</code></div>
            <div className="wd-code-line"><span>07</span><code>    &apos;button&apos;).click();</code></div>
            <div className="wd-code-line"><span>08</span><code>  await expect(page).toHaveURL(</code></div>
            <div className="wd-code-line"><span>09</span><code>    /dashboard/);</code></div>
            <div className="wd-code-line"><span>10</span><code>{'});'}</code></div>
            <div className="wd-code-line"><span>11</span><code><span className="wd-terminal-cursor">▋</span></code></div>
          </div>
          <div className="wd-terminal-bottom"><span><span className="wd-live-dot"/> TEST AUTOMATION WORKSPACE</span><span>WRITE · RUN · VERIFY</span></div>
          <div className="wd-terminal-floating"><ShieldCheck size={22}/><span><strong>Test. Trace. Improve.</strong><small>Browsers, APIs and reusable tests.</small></span></div>
        </div>
      </div>
    </section>

    <section className="wd-strip" id="pw-intro"><div className="wd-container">
      <div className="wd-strip-head"><Eyebrow>MODERN WEB AUTOMATION</Eyebrow><h2>What Is Playwright Automation Testing?</h2>
        <p>Playwright is a free browser automation tool from Microsoft. It can test web applications using code, run tests on Chromium, Firefox and WebKit, capture screenshots, and check API responses. It supports concurrent test execution and auto-waiting.</p></div>
      <div className="wd-strip-grid pw-track-grid">{stack.map(item => { const Icon = item.icon; return <article className="wd-strip-card" key={item.title}><Icon size={22}/><strong>{item.title}</strong><small>{item.description}</small></article> })}</div>
    </div></section>

    <section className="wd-section" id="pw-benefits"><div className="wd-container">
      <SectionHeading label="WHY XPERTSEDGE" title="Why Choose XpertsEdge for Playwright Training?" description="Follow structured lessons, practise writing test scripts and prepare for real testing tasks with trainer guidance." />
      <div className="wd-benefits-grid">{benefits.map(item => { const Icon = item.icon; return <article className="wd-benefit" key={item.title}><Icon size={23}/><h3>{item.title}</h3><p>{item.description}</p></article> })}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="pw-syllabus"><div className="wd-container">
      <SectionHeading label="COMPLETE LEARNING PATH" title="Playwright Automation Course Syllabus" description="Eight modules from software testing and JavaScript fundamentals through TypeScript, E2E testing, frameworks, APIs, advanced workflows and real projects." />
      <div className="wd-pillar-grid pw-syllabus-grid">{modules.map(module => { const Icon = module.icon; return <article className={`wd-pillar-card wd-tone-${module.tone}`} key={module.number}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={22}/></div><span>MODULE {module.number}</span></div>
        <h3>{module.title}</h3><p>{module.description}</p>
        <ul>{module.items.map(item => <li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
      </article> })}</div>
    </div></section>

    <section className="wd-section" id="pw-framework"><div className="wd-container">
      <SectionHeading label="FROM SCRIPTS TO FRAMEWORKS" title="Build Maintainable Playwright Test Suites" description="Combine locators, fixtures, hooks, POM, test data and reports into a structured automation workflow." />
      <div className="pw-framework-layout">
        <div className="pw-framework-steps">
          <article><span>01</span><div><h3>Automate browser scenarios</h3><p>Use Playwright locators, page actions, assertions and end-to-end browser interactions.</p></div></article>
          <article><span>02</span><div><h3>Organise fixtures and test suites</h3><p>Practise TypeScript, fixtures, hooks, reusable test data and Page Object Model.</p></div></article>
          <article><span>03</span><div><h3>Verify APIs and troubleshoot</h3><p>Work with HTTP methods, responses, multiple browsers, reports, Git and CI/CD basics.</p></div></article>
        </div>
        <aside className="pw-framework-aside"><Terminal size={31}/><Eyebrow>FRAMEWORK PRACTICE</Eyebrow><h3>Write. Run. Debug.</h3><p>Learn the journey from individual scripts to maintainable test suites. Use real exercises to understand failures and report meaningful results.</p><a href="#pw-practice" className="wd-secondary">Explore Hands-On Projects <ArrowRight size={16}/></a></aside>
      </div>
    </div></section>

    <section className="wd-section wd-section-dark" id="pw-practice"><div className="wd-container">
      <SectionHeading label="PRACTICAL WORK" title="Playwright Hands-On Project Training" description="Apply browser testing, API checks and framework concepts in practical scenarios, from understanding requirements to reporting issues." />
      <div className="wd-project-grid pw-project-grid">{practices.map(project => { const Icon = project.icon; return <article className="wd-project-card" key={project.title}>
        <div className="wd-project-top"><Icon size={21}/><small>{project.tag}</small></div><h3>{project.title}</h3><p>{project.description}</p><span><CheckCircle2 size={14}/> Guided project practice</span>
      </article> })}</div>
    </div></section>

    <section className="wd-section" id="pw-audience"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>WHO CAN JOIN</Eyebrow><h2>Playwright Training for Beginners and Professionals</h2><p>No previous Playwright experience is needed. Basic JavaScript knowledge is helpful, and beginners can start with the fundamentals.</p>
        {audience.map(([title, description]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
      </article>
      <article className="wd-career-box"><Eyebrow>PLACEMENT ASSISTANCE</Eyebrow><h2>Prepare for Automation Testing Interviews</h2><p>Work on coding practice, technical interview questions, mock interviews, project discussions and resume preparation.</p>
        {placement.map(([title, description]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
        <small>Placement assistance supports career preparation; employment is not guaranteed.</small>
      </article>
    </div></section>

    <section className="wd-section wd-section-dark" id="pw-compare"><div className="wd-container">
      <SectionHeading label="COMPARE AUTOMATION TOOLS" title="Playwright vs Selenium: Which Should You Learn?" description="Both tools support browser automation. Compare key capabilities, then choose a learning path that matches your current skills and goals." />
      <div className="pw-comparison" role="region" aria-label="Playwright and Selenium comparison" tabIndex={0}>
        <table><thead><tr><th scope="col">Feature</th><th scope="col">Playwright</th><th scope="col">Selenium</th></tr></thead><tbody>
          {comparison.map(([feature, playwright, selenium]) => <tr key={feature}><th scope="row">{feature}</th><td>{playwright}</td><td>{selenium}</td></tr>)}
        </tbody></table>
      </div>
      <p className="pw-comparison-note">Both tools can help you develop test automation skills. Learning either is useful; developing skills in both can broaden your options.</p>
    </div></section>

    <section className="wd-section" id="pw-careers"><div className="wd-container">
      <SectionHeading label="CAREER OPPORTUNITIES" title="Career Paths After Playwright Training in Chennai" description="Explore QA automation and testing opportunities based on your skills, practice, projects and interview performance." />
      <div className="pw-careers-layout">
        <article className="wd-career-box"><h3>Roles to explore</h3><p>Build practical Playwright experience and prepare for opportunities in software testing.</p>
          <div className="wd-role-tags">{careers.map(role => <span key={role}><Check size={13}/>{role}</span>)}</div>
        </article>
        <article className="pw-salary-box"><BriefcaseBusiness size={27}/><h3>Course Fees, Duration &amp; Batch Details</h3><p>Fees and learning time vary based on the course plan and prior coding knowledge. Ask our team about current fees, training hours and batch timings.</p><a className="wd-secondary" href="#enquire">Ask About Course Details <ArrowUpRight size={16}/></a></article>
      </div>
    </div></section>

    <section className="wd-section wd-section-dark" id="pw-faq"><div className="wd-container">
      <SectionHeading label="COMMON QUESTIONS" title="Playwright Training — Frequently Asked Questions" description="Answers about learning JavaScript, browser and API testing, courses, fees, placement support and career preparation." />
      <div className="wd-faq-grid">{faqs.map(([question, answer]) => <details className="wd-faq" key={question}><summary>{question}<ChevronDown size={17}/></summary><p>{answer}</p></details>)}</div>
    </div></section>

    <section className="wd-section wd-end-section" id="enquire"><div className="wd-container"><div className="wd-end-card">
      <div className="wd-end-copy"><Eyebrow>START YOUR PLAYWRIGHT JOURNEY</Eyebrow><h2>Learn Playwright Automation at XpertsEdge Technologies</h2><p>Practise JavaScript, TypeScript, browser automation, API testing and framework development through guided learning and real-time projects in Chennai.</p>
        <div className="wd-end-bullets"><span><CheckCircle2 size={18}/> Browser, E2E and API testing</span><span><CheckCircle2 size={18}/> Playwright frameworks and projects</span><span><CheckCircle2 size={18}/> Resume and interview guidance</span></div>
        <span className="wd-location"><Globe2 size={16}/> Anna Nagar, Chennai · Online and classroom enquiries</span>
      </div>
      <PlaywrightLeadForm />
    </div></div></section>
  </main>
}
