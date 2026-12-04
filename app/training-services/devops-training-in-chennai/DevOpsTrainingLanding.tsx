'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, Boxes, BriefcaseBusiness,
  CalendarDays, CheckCircle2, ChevronDown, Cloud, CloudCog,
  Code2, Container, FileCode2, GitBranch, Globe2,
  GraduationCap, Layers3, MonitorCog, Rocket,
  Server, Settings2, Terminal, Workflow, Users, Wrench,
} from 'lucide-react'
import { submitContactOrDemoLead } from '@/lib/leadSubmission'
import { filterEmail, filterName, filterPhone, formatPhoneWithCode } from '@/lib/formFilters'

const benefits = [
  { title: 'Industry-Based Course', description: 'Learn the cloud, code and automation tools used in DevOps teams.', icon: BriefcaseBusiness },
  { title: 'Hands-On Training', description: 'Practise real tasks and understand day-to-day release workflows.', icon: Wrench },
  { title: 'Expert Trainer Support', description: 'Ask questions, get guidance and build skills step by step.', icon: GraduationCap },
  { title: 'Real-Time Projects', description: 'Learn how teams build, package and release software.', icon: Rocket },
  { title: 'Placement Assistance', description: 'Receive available resume, interview and career preparation support.', icon: BadgeCheck },
  { title: 'Beginner-Friendly', description: 'Start with Linux and Git before moving into cloud and automation.', icon: BookOpen },
] as const

const syllabus = [
  { number: '01', title: 'Linux', icon: Terminal, tone: 'green', description: 'Understand the operating system used by many cloud servers.', items: ['Linux commands', 'Files and directories', 'Users and permissions', 'Server setup basics'] },
  { number: '02', title: 'Git and GitHub', icon: GitBranch, tone: 'cyan', description: 'Manage versions of code and collaborate with teams.', items: ['Version control', 'Code sharing', 'Working with GitHub', 'Team workflows'] },
  { number: '03', title: 'Python and Shell', icon: Code2, tone: 'lime', description: 'Learn basic scripting used for task automation.', items: ['Basic coding', 'Shell scripts', 'Python basics', 'Routine task automation'] },
  { number: '04', title: 'AWS', icon: Cloud, tone: 'green', description: 'Build cloud foundations and explore key AWS services.', items: ['Amazon EC2', 'Amazon S3', 'AWS IAM', 'Cloud services'] },
  { number: '05', title: 'Azure DevOps', icon: CloudCog, tone: 'cyan', description: 'Explore collaboration and delivery tools within Azure DevOps.', items: ['Azure Repos', 'Azure Pipelines', 'Project tools', 'Delivery workflows'] },
  { number: '06', title: 'Jenkins', icon: Settings2, tone: 'lime', description: 'Learn how continuous integration automates software builds.', items: ['Build jobs', 'CI/CD pipelines', 'Automated testing steps', 'Build and release concepts'] },
  { number: '07', title: 'Docker', icon: Container, tone: 'green', description: 'Package applications in repeatable container environments.', items: ['Docker images', 'Containers', 'App setup', 'Container lifecycle'] },
  { number: '08', title: 'Kubernetes', icon: Boxes, tone: 'cyan', description: 'Understand how containerised applications are deployed and managed.', items: ['App deployment', 'Container orchestration', 'Managing workloads', 'Kubernetes basics'] },
  { number: '09', title: 'Terraform', icon: Layers3, tone: 'lime', description: 'Learn infrastructure provisioning through code.', items: ['Cloud resource setup', 'Infrastructure automation', 'Terraform basics', 'Managing infrastructure'] },
  { number: '10', title: 'Ansible', icon: Server, tone: 'green', description: 'Explore repeatable configuration and server tasks.', items: ['Server setup', 'Configuration basics', 'Task automation', 'Reducing manual work'] },
  { number: '11', title: 'CI/CD', icon: Workflow, tone: 'cyan', description: 'Connect code, testing, builds and releases in a delivery pipeline.', items: ['Code integration', 'Build stages', 'Testing stages', 'Software releases'] },
  { number: '12', title: 'Monitoring', icon: MonitorCog, tone: 'lime', description: 'Learn how teams observe systems and respond to issues.', items: ['Logs', 'Application checks', 'System health', 'Basic monitoring'] },
] as const

const toolGroups = [
  { icon: GitBranch, title: 'Git & GitHub', description: 'Save and share code while learning how teams collaborate on the same project.' },
  { icon: Cloud, title: 'AWS & Azure', description: 'Explore cloud servers, storage, networks and cloud-hosted applications.' },
  { icon: Container, title: 'Docker & Kubernetes', description: 'Package applications into containers and learn deployment orchestration.' },
  { icon: Workflow, title: 'Jenkins CI/CD', description: 'Build, test and release software through automated pipelines.' },
  { icon: Layers3, title: 'Terraform & Ansible', description: 'Provision resources and automate server configuration and daily tasks.' },
] as const

const projects = [
  { icon: Workflow, tag: 'CI/CD PROJECT', title: 'Jenkins Pipeline', description: 'Connect Jenkins and GitHub to build a pipeline for code builds and releases.' },
  { icon: Container, tag: 'CONTAINER PROJECT', title: 'Docker Application', description: 'Build a Docker image and run an application inside a container.' },
  { icon: Boxes, tag: 'ORCHESTRATION PROJECT', title: 'Kubernetes Deployment', description: 'Deploy an application and practise managing container workloads.' },
  { icon: Cloud, tag: 'CLOUD PROJECT', title: 'AWS Deployment', description: 'Set up AWS cloud services and practise deploying an application.' },
  { icon: Layers3, tag: 'INFRASTRUCTURE PROJECT', title: 'Terraform Resources', description: 'Create and manage basic cloud infrastructure using Terraform.' },
] as const

const audience = [
  ['Freshers and Graduates', 'Begin with Linux, Git and cloud basics before progressing to DevOps tools.'],
  ['Software Developers', 'Understand automated build, testing and application release workflows.'],
  ['System Administrators', 'Extend server administration skills into cloud and infrastructure automation.'],
  ['Software Testers', 'Learn how CI/CD pipelines connect automated testing with software releases.'],
  ['Working Professionals', 'Explore cloud, containers and automation as you prepare for DevOps roles.'],
] as const

const placement = [
  'Resume writing support', 'Technical interview practice', 'DevOps interview questions',
  'Project explanation practice', 'Technical skill tests', 'Job opening guidance',
  'Placement assistance',
] as const

const careers = [
  ['DevOps Engineer', 'Build and release software'],
  ['Cloud Engineer', 'Manage cloud services'],
  ['AWS DevOps Engineer', 'Manage AWS and DevOps tasks'],
  ['Site Reliability Engineer', 'Check and improve system health'],
  ['Build and Release Engineer', 'Manage software builds'],
  ['Kubernetes Engineer', 'Manage apps and containers'],
  ['Infrastructure Engineer', 'Manage servers and systems'],
] as const

const salaryEstimates = [
  ['Fresher', '₹3–5 LPA'], ['1–3 years', '₹4–8 LPA'],
  ['3–5 years', '₹7–12 LPA'], ['5+ years', '₹10–18+ LPA'],
] as const

const certifications = [
  { icon: Cloud, title: 'AWS Certified DevOps Engineer – Professional', tag: 'AWS' },
  { icon: CloudCog, title: 'Microsoft Certified: DevOps Engineer Expert', tag: 'MICROSOFT' },
  { icon: Boxes, title: 'Certified Kubernetes Administrator (CKA)', tag: 'KUBERNETES' },
  { icon: Layers3, title: 'HashiCorp Certified: Terraform Associate', tag: 'TERRAFORM' },
] as const

const faqs = [
  ['Which is the best DevOps training institute in Chennai?', 'Look for practical classes, real projects, trainer support and placement assistance. XpertsEdge Technologies offers training focused on these areas.'],
  ['Where can I learn DevOps in Chennai?', 'XpertsEdge Technologies provides DevOps training covering Linux, Git, AWS, Azure, Docker, Jenkins and Kubernetes.'],
  ['What is the fee for DevOps training in Chennai?', 'Course fees depend on the training plan and class hours. Contact XpertsEdge Technologies for current fees and batch details.'],
  ['How long does it take to complete a DevOps course?', 'The course may take around 2–4 months, depending on the selected syllabus, batch and class hours. Confirm the current schedule with our team.'],
  ['Does DevOps training in Chennai include placement assistance?', 'XpertsEdge Technologies offers available resume preparation, technical interview practice and job-search guidance. Placement is not guaranteed.'],
  ['Is DevOps suitable for beginners and freshers?', 'Yes. Start with Linux, Git and basic coding, then move to cloud services and automation tools.'],
  ['What topics are covered in a DevOps training course?', 'Linux, Git, AWS, Azure, Jenkins, Docker, Kubernetes, Terraform, Ansible, CI/CD and monitoring are covered.'],
  ['Which DevOps tools should beginners learn first?', 'Start with Linux and Git, then basic scripting and cloud services. Move on to Docker, Jenkins and Kubernetes as you progress.'],
  ['What is the salary of a DevOps engineer in Chennai?', 'The source document gives a rough fresher estimate of ₹3–5 LPA. Actual salaries vary widely with skill, experience, company and role.'],
  ['How can I become a job-ready DevOps engineer in Chennai?', 'Build Linux, Git and cloud foundations, practise with AWS, Docker and Jenkins, complete projects and prepare for technical interviews.'],
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="wd-eyebrow"><span className="wd-pulse-dot" />{children}</span>
}
function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="wd-section-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
}

function DevOpsLeadForm() {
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
        course: 'DevOps',
        subject: 'DevOps Training in Chennai enquiry',
        message: `DevOps course enquiry. Preferred learning mode: ${mode}. Please share current fees, duration, weekday/weekend batches, practical projects, certification support and placement assistance details.`,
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
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Unable to submit your enquiry. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return <form className="wd-lead-form" onSubmit={submit}>
    <h3>Talk to Our DevOps Course Advisor</h3>
    <p>Ask about Linux, AWS, Azure, Docker, Kubernetes, Jenkins, fees and upcoming batches.</p>
    <label htmlFor="do-name">Full name</label>
    <input id="do-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={150}
      value={name} onChange={event => setName(filterName(event.target.value))} placeholder="Enter your full name" />
    <label htmlFor="do-email">Email address</label>
    <input id="do-email" name="email" type="email" autoComplete="email" required maxLength={254}
      value={email} onChange={event => setEmail(filterEmail(event.target.value))} placeholder="you@example.com" />
    <label htmlFor="do-phone">Mobile number</label>
    <div className="wd-phone-field"><span>+91</span><input id="do-phone" name="phone" type="tel" autoComplete="tel-national"
      required inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number"
      maxLength={10} value={phone} onChange={event => setPhone(filterPhone(event.target.value))} placeholder="9876543210" /></div>
    <fieldset className="wd-mode"><legend>Preferred learning mode</legend>
      <label><input type="radio" name="do-mode" checked={mode === 'Classroom'} onChange={() => setMode('Classroom')} /> Classroom</label>
      <label><input type="radio" name="do-mode" checked={mode === 'Online'} onChange={() => setMode('Online')} /> Online</label>
    </fieldset>
    {message && <p className="wd-form-message" role="status" aria-live="polite">{message}</p>}
    <button className="wd-primary wd-form-button" type="submit" disabled={submitting}>
      {submitting ? 'Submitting securely…' : 'Request DevOps Course Details'} <ArrowRight size={17}/>
    </button>
    <small>We will contact you about XpertsEdge training. Existing OTP verification is used when enabled in the website configuration.</small>
  </form>
}

export default function DevOpsTrainingLanding() {
  // Match the existing dedicated course-page pattern without touching shared popup code.
  useEffect(() => {
    try { sessionStorage.setItem('reg_popup_seen', '1') } catch { /* Storage may be unavailable. */ }
  }, [])

  return <main className="wd-page do-page">
    <section className="wd-hero wd-grid-pattern">
      <div className="wd-orb wd-orb-one" aria-hidden="true"/><div className="wd-orb wd-orb-two" aria-hidden="true"/>
      <div className="wd-container wd-hero-grid">
        <div className="wd-hero-content">
          <Eyebrow>LINUX · AWS · AZURE · DOCKER · KUBERNETES</Eyebrow>
          <nav className="wd-breadcrumb" aria-label="Breadcrumb"><span>Training Services</span><span>/</span><span>DevOps Training</span></nav>
          <h1>DevOps Training<br/><span>in Chennai</span></h1>
          <p className="wd-hero-lead">Learn DevOps tools through hands-on tasks, cloud labs and real-time projects with guidance from XpertsEdge Technologies.</p>
          <p className="wd-hero-copy">Start with Linux and Git, then explore AWS, Azure, Jenkins, Docker, Kubernetes, Terraform and Ansible. Designed for freshers and working professionals.</p>
          <div className="wd-hero-actions">
            <a href="#do-syllabus" className="wd-primary">Explore Syllabus <ArrowRight size={18}/></a>
            <a href="#enquire" className="wd-secondary">Talk to a Course Advisor <ArrowUpRight size={17}/></a>
          </div>
          <div className="wd-hero-metrics">
            <span><CheckCircle2 size={16}/> Hands-On Practice</span>
            <span><Cloud size={16}/> Cloud & Automation</span>
            <span><BadgeCheck size={16}/> Career Preparation</span>
          </div>
        </div>
        <div className="wd-hero-visual" aria-label="Illustrative CI/CD pipeline code. Not a running build.">
          <div className="wd-terminal-top"><span><i/><i/><i/></span><b>devops-lab / delivery-workspace</b><span>● DEMO</span></div>
          <div className="wd-terminal-tabs" aria-hidden="true"><span><FileCode2 size={14}/> pipeline.yml</span><small>CI/CD · DevOps</small></div>
          <div className="wd-terminal-body" aria-hidden="true">
            <div className="wd-code-line"><span>01</span><code><em># Build and release workflow</em></code></div>
            <div className="wd-code-line"><span>02</span><code><b>name:</b> devops-pipeline</code></div>
            <div className="wd-code-line"><span>03</span><code><b>on:</b> push</code></div>
            <div className="wd-code-line"><span>04</span><code><b>jobs:</b></code></div>
            <div className="wd-code-line"><span>05</span><code>  build:</code></div>
            <div className="wd-code-line"><span>06</span><code>    <b>runs-on:</b> ubuntu-latest</code></div>
            <div className="wd-code-line"><span>07</span><code>    steps:</code></div>
            <div className="wd-code-line"><span>08</span><code>      - run: npm ci</code></div>
            <div className="wd-code-line"><span>09</span><code>      - run: npm test</code></div>
            <div className="wd-code-line"><span>10</span><code>      - run: docker build .</code></div>
            <div className="wd-code-line"><span>11</span><code><span className="wd-terminal-cursor">▋</span></code></div>
          </div>
          <div className="wd-terminal-bottom"><span><span className="wd-live-dot"/> DELIVERY WORKFLOW</span><span>BUILD · TEST · DEPLOY</span></div>
          <div className="wd-terminal-floating"><Rocket size={22}/><span><strong>Build. Automate. Deploy.</strong><small>From code changes to cloud releases.</small></span></div>
        </div>
      </div>
    </section>

    <section className="wd-strip" id="do-intro"><div className="wd-container">
      <div className="wd-strip-head"><Eyebrow>DEVOPS FOUNDATIONS</Eyebrow><h2>Learn How Modern Software Gets Delivered</h2>
        <p>DevOps connects development, testing, infrastructure and operations. Learn the tools used to collaborate on code, automate releases, run containers and monitor applications.</p></div>
      <div className="wd-strip-grid do-track-grid">
        <article className="wd-strip-card"><Terminal size={22}/><strong>Linux & Git</strong><small>Build your command-line and version-control foundations.</small></article>
        <article className="wd-strip-card"><Cloud size={22}/><strong>AWS & Azure</strong><small>Explore the cloud services used to run modern applications.</small></article>
        <article className="wd-strip-card"><Container size={22}/><strong>Containers</strong><small>Package and manage applications with Docker and Kubernetes.</small></article>
        <article className="wd-strip-card"><Workflow size={22}/><strong>CI/CD & Automation</strong><small>Connect builds, tests and releases through repeatable workflows.</small></article>
      </div>
    </div></section>

    <section className="wd-section" id="do-benefits"><div className="wd-container">
      <SectionHeading label="WHY XPERTSEDGE" title="Why Choose XpertsEdge for DevOps Training?" description="Start from the basics, apply each lesson through practical tasks and build confidence for project discussions and interviews."/>
      <div className="wd-benefits-grid">{benefits.map(item => { const Icon = item.icon; return <article className="wd-benefit" key={item.title}>
        <Icon size={23}/><h3>{item.title}</h3><p>{item.description}</p>
      </article> })}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="do-syllabus"><div className="wd-container">
      <SectionHeading label="STRUCTURED LEARNING PATH" title="DevOps Course Syllabus" description="Twelve learning modules spanning Linux, version control, cloud, containers, infrastructure as code, CI/CD and monitoring."/>
      <div className="wd-pillar-grid do-syllabus-grid">{syllabus.map(module => { const Icon = module.icon; return <article className={`wd-pillar-card wd-tone-${module.tone}`} key={module.number}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={22}/></div><span>MODULE {module.number}</span></div>
        <h3>{module.title}</h3><p>{module.description}</p>
        <ul>{module.items.map(item => <li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
      </article> })}</div>
    </div></section>

    <section className="wd-section" id="do-tools"><div className="wd-container">
      <SectionHeading label="TOOLS & TECHNOLOGIES" title="Learn Popular DevOps Tools Through Practice" description="Discover how cloud platforms, containers, CI/CD pipelines and infrastructure automation fit together."/>
      <div className="do-tools-grid">{toolGroups.map(group => { const Icon = group.icon; return <article key={group.title} className="do-tool-card">
        <span className="do-tool-icon"><Icon size={24}/></span><h3>{group.title}</h3><p>{group.description}</p>
      </article> })}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="do-projects"><div className="wd-container">
      <SectionHeading label="REAL-TIME PROJECT TRAINING" title="Build Practical DevOps Projects" description="Work through guided projects that introduce common DevOps responsibilities, from automated builds to cloud infrastructure."/>
      <div className="wd-project-grid do-project-grid">{projects.map(project => { const Icon = project.icon; return <article className="wd-project-card" key={project.title}>
        <div className="wd-project-top"><Icon size={21}/><small>{project.tag}</small></div><h3>{project.title}</h3><p>{project.description}</p><span><CheckCircle2 size={14}/> Practical learning project</span>
      </article> })}</div>
    </div></section>

    <section className="wd-section" id="do-audience"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>WHO CAN JOIN</Eyebrow><h2>DevOps Training for Freshers and Professionals</h2>
        <p>Choose a learning path whether you are starting an IT career or building on software, QA or administration experience.</p>
        {audience.map(([title, description]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
      </article>
      <article className="wd-career-box"><Eyebrow>PLACEMENT ASSISTANCE</Eyebrow><h2>Prepare for Technical Interviews</h2>
        <p>Get guidance on presenting your projects, practising interview questions and exploring relevant openings.</p>
        {placement.map(item => <div className="wd-audience-row" key={item}><CheckCircle2 size={17}/><span><strong>{item}</strong></span></div>)}
        <small>Placement assistance supports job preparation; no job or selection is guaranteed.</small>
      </article>
    </div></section>

    <section className="wd-section wd-section-dark" id="do-careers"><div className="wd-container">
      <SectionHeading label="YOUR CAREER PATH" title="DevOps Career Opportunities in Chennai" description="Explore engineering, cloud infrastructure, software release and site-reliability roles based on your skills and experience."/>
      <div className="do-careers-grid">
        <div className="do-table-card" role="region" aria-label="DevOps job roles and responsibilities" tabIndex={0}>
          <table><thead><tr><th scope="col">Job Role</th><th scope="col">What You Will Do</th></tr></thead>
            <tbody>{careers.map(([role, task]) => <tr key={role}><td>{role}</td><td>{task}</td></tr>)}</tbody></table>
        </div>
        <div className="do-salary-card"><Eyebrow>INDICATIVE ONLY</Eyebrow><h3>DevOps Salary Estimates</h3>
          <p>These approximate annual salary ranges are from the supplied course content, not verified live salary data.</p>
          <div className="do-salary-rows">{salaryEstimates.map(([experience, salary]) => <div key={experience}><span>{experience}</span><strong>{salary}</strong></div>)}</div>
          <small>Actual pay varies by company, city, technical skills, role and experience. These estimates are not guaranteed.</small>
        </div>
      </div>
    </div></section>

    <section className="wd-section" id="do-certifications"><div className="wd-container">
      <SectionHeading label="CERTIFICATION PATHWAYS" title="Explore DevOps Certifications" description="Build skills for recognised cloud, Kubernetes and infrastructure certifications. Official exam registration and fees are separate unless explicitly included."/>
      <div className="do-cert-grid">{certifications.map(cert => { const Icon = cert.icon; return <article className="do-cert-card" key={cert.title}>
        <div className="do-cert-icon"><Icon size={25}/></div><span>{cert.tag}</span><h3>{cert.title}</h3>
      </article> })}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="do-fees"><div className="wd-container">
      <SectionHeading label="COURSE INFORMATION" title="DevOps Fees, Duration & Available Batches" description="Contact our team for current course fees, batch timings and available training options."/>
      <div className="do-course-details">
        <article><CalendarDays size={24}/><h3>Course Duration</h3><p>The document indicates approximately 2–4 months. The exact schedule depends on the chosen plan and class hours.</p></article>
        <article><Globe2 size={24}/><h3>Training Mode</h3><p>Ask about available classroom or online learning options, including weekday and weekend schedules.</p></article>
        <article><Users size={24}/><h3>Course Fees</h3><p>Course fees depend on course structure, training hours and current batches. Enquire for updated details.</p></article>
      </div>
      <div className="do-fees-action"><span><CheckCircle2 size={17}/> Ask for upcoming batches and current course details.</span><a href="#enquire" className="wd-primary">Enquire About DevOps <ArrowRight size={17}/></a></div>
    </div></section>

    <section className="wd-section" id="do-faq"><div className="wd-container">
      <SectionHeading label="YOUR QUESTIONS" title="DevOps Training — Frequently Asked Questions" description="Answers about tools, entry requirements, learning duration, fees, certifications and job preparation."/>
      <div className="wd-faq-grid">{faqs.map(([question, answer]) => <details className="wd-faq" key={question}><summary>{question}<ChevronDown size={17}/></summary><p>{answer}</p></details>)}</div>
    </div></section>

    <section className="wd-section wd-end-section" id="enquire"><div className="wd-container"><div className="wd-end-card">
      <div className="wd-end-copy"><Eyebrow>START YOUR DEVOPS JOURNEY</Eyebrow><h2>Build Your DevOps Career with XpertsEdge Technologies</h2>
        <p>Learn Linux, Git, AWS, Azure, Jenkins, Docker, Kubernetes, Terraform and Ansible. Practise real-time projects and prepare for technical interviews.</p>
        <div className="wd-end-bullets"><span><CheckCircle2 size={18}/> Cloud and automation fundamentals</span><span><CheckCircle2 size={18}/> Real-time DevOps projects</span><span><CheckCircle2 size={18}/> Resume and interview guidance</span></div>
        <span className="wd-location"><Globe2 size={16}/> Anna Nagar, Chennai · Course and batch enquiries</span>
      </div>
      <DevOpsLeadForm />
    </div></div></section>
  </main>
}
