'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, BriefcaseBusiness,
  CalendarDays, Check, CheckCircle2, ChevronDown, ClipboardCheck,
  ClipboardList, Code2, Coffee, FileCode2, FileText, GitBranch,
  GraduationCap, Layers3, Laptop, MonitorCheck, MousePointerClick,
  Rocket, SearchCheck, ShieldCheck, Terminal, Workflow, Globe2,
} from 'lucide-react'
import { submitContactOrDemoLead } from '@/lib/leadSubmission'
import { filterEmail, filterName, filterPhone, formatPhoneWithCode } from '@/lib/formFilters'

const benefits = [
  { title: 'Simple Learning', description: 'Start with software testing and Java fundamentals before writing automation scripts.', icon: BookOpen },
  { title: 'Practical Classes', description: 'Practise browser actions, locators, assertions and test execution in guided sessions.', icon: Laptop },
  { title: 'Expert Guidance', description: 'Get trainer support as you progress through Java, Selenium and framework concepts.', icon: GraduationCap },
  { title: 'Real-Time Projects', description: 'Work through familiar website testing flows and build practical experience.', icon: MonitorCheck },
  { title: 'Beginner-Friendly', description: 'No previous Selenium experience is required to begin learning.', icon: ClipboardCheck },
  { title: 'Placement Assistance', description: 'Prepare your resume and practise interview questions and project explanations.', icon: BadgeCheck },
  { title: 'Career Support', description: 'Understand QA automation roles and how to prepare for job applications.', icon: BriefcaseBusiness },
] as const

const modules = [
  { number: '01', title: 'Software Testing Basics', icon: BookOpen, tone: 'green', description: 'Learn how software testers plan, execute and report testing activities.', items: ['What is software testing?', 'Manual testing basics', 'SDLC and STLC', 'Test cases and test plans', 'Functional testing', 'Non-functional testing', 'Types of software testing', 'Basics of automation testing'] },
  { number: '02', title: 'Java Programming for Selenium', icon: Coffee, tone: 'cyan', description: 'Build the Java foundation needed to write and understand test scripts.', items: ['Java basics', 'Variables and data types', 'Operators and loops', 'If and else conditions', 'Classes and objects', 'Inheritance and polymorphism', 'Exception handling', 'Arrays and collections'] },
  { number: '03', title: 'Selenium WebDriver', icon: MonitorCheck, tone: 'lime', description: 'Automate browser interactions and verify website behaviour.', items: ['Introduction and WebDriver setup', 'Browser control', 'Locators and web elements', 'XPath and CSS selectors', 'Alerts and dropdowns', 'Mouse and keyboard actions', 'Frames and windows', 'Wait commands', 'Taking screenshots', 'Writing and running test scripts'] },
  { number: '04', title: 'TestNG and Maven', icon: Workflow, tone: 'green', description: 'Organise test execution, manage dependencies and review reports.', items: ['TestNG basics and annotations', 'Test groups and test order', 'Assertions and test reports', 'Parallel test runs', 'Maven basics', 'Maven dependencies', 'Running tests with Maven'] },
  { number: '05', title: 'Automation Framework Development', icon: Layers3, tone: 'cyan', description: 'Structure reusable Selenium tests with maintainable frameworks.', items: ['Framework basics', 'Data-driven framework', 'Page Object Model (POM)', 'Hybrid framework', 'Reusable test scripts', 'Test data setup', 'Reports and logs', 'Framework execution'] },
  { number: '06', title: 'Hands-On Real-Time Projects', icon: Rocket, tone: 'lime', description: 'Apply your Selenium skills to realistic web application scenarios.', items: ['Testing website login pages', 'Testing sign-up forms', 'Checking search features', 'Testing website links', 'Handling page elements', 'Running test cases', 'Finding and reporting errors'] },
] as const

const stack = [
  { title: 'Java', description: 'Write clear automation scripts and reusable methods.', icon: Coffee },
  { title: 'Selenium WebDriver', description: 'Control browsers and validate web application flows.', icon: MonitorCheck },
  { title: 'TestNG', description: 'Organise tests, assertions, execution and reports.', icon: ClipboardCheck },
  { title: 'Maven', description: 'Manage test dependencies and run the test suite.', icon: GitBranch },
] as const

const practices = [
  { icon: MousePointerClick, tag: 'AUTHENTICATION', title: 'Login Page Automation', description: 'Test valid and invalid login scenarios with Selenium WebDriver.' },
  { icon: ClipboardList, tag: 'FORM VALIDATION', title: 'Sign-Up Form Testing', description: 'Practise entering inputs and checking required field behaviour.' },
  { icon: SearchCheck, tag: 'SEARCH FEATURES', title: 'Search Flow Testing', description: 'Locate search fields and verify application search behaviour.' },
  { icon: CheckCircle2, tag: 'NAVIGATION', title: 'Website Link Checks', description: 'Validate navigation and links across website screens.' },
  { icon: Code2, tag: 'WEB ELEMENTS', title: 'Browser Interactions', description: 'Work with dropdowns, alerts, frames, windows and user actions.' },
  { icon: FileText, tag: 'REPORTING', title: 'Test Execution & Defects', description: 'Run test cases, collect evidence and report unexpected behaviour.' },
] as const

const audience = [
  ['Freshers and Graduates', 'Start with Java and software testing, then build automation skills.'],
  ['Manual Testers', 'Move from manual test cases towards Selenium-based browser automation.'],
  ['Working Professionals', 'Add Selenium WebDriver, TestNG and frameworks to your testing knowledge.'],
  ['Career Switchers', 'Begin with testing fundamentals and develop practical skills step by step.'],
] as const

const placement = [
  ['Resume Writing', 'Get tips on presenting your Java, Selenium and testing skills.'],
  ['Java Interview Practice', 'Prepare for foundational coding and object-oriented questions.'],
  ['Selenium Interview Questions', 'Review locators, waits, browser controls and WebDriver concepts.'],
  ['Mock Interview Sessions', 'Practise explaining your approach and answering technical questions.'],
  ['Project Explanation', 'Build confidence describing frameworks, test cases and defects.'],
  ['Job Search Guidance', 'Explore roles that match your developing automation skills.'],
] as const

const careers = [
  'Selenium Automation Tester', 'Automation Test Engineer', 'Software Test Engineer',
  'QA Engineer', 'Java Selenium Tester', 'QA Automation Engineer', 'Test Automation Developer',
] as const

const courseDetails = [
  ['Course Name', 'Selenium Automation Testing'],
  ['Course Level', 'Beginner to Advanced'],
  ['Programming Language', 'Java'],
  ['Main Tool', 'Selenium WebDriver'],
  ['Other Tools', 'TestNG and Maven'],
  ['Practical Training', 'Exercises and real-time projects'],
  ['Placement Support', 'Placement assistance'],
  ['Eligibility', 'Freshers and working professionals'],
] as const

const faqs = [
  ['Which is the best Selenium training institute in Chennai?', 'Compare institutes on practical classes, trainer guidance, real-time projects and job preparation. XpertsEdge Technologies offers Selenium training for freshers and working professionals.'],
  ['Where can I learn Selenium automation testing in Chennai?', 'XpertsEdge Technologies offers Selenium WebDriver training with Java, TestNG, Maven and hands-on project practice in Chennai.'],
  ['What is the fee for Selenium training in Chennai?', 'Fees can vary with the training plan and course length. Contact the team for current course fee and batch details.'],
  ['How long does it take to learn Selenium WebDriver?', 'It depends on your starting level and learning pace. Beginners can learn Java basics first, then Selenium WebDriver and frameworks. Enquire for the current schedule.'],
  ['Does Selenium training include placement assistance?', 'Training includes available resume, interview and job-search guidance. Placement assistance does not guarantee employment.'],
  ['Is Selenium automation testing suitable for beginners?', 'Yes. Start with Java and testing fundamentals before learning to write browser automation scripts.'],
  ['What topics are covered in a Selenium course?', 'The course includes Java basics, Selenium WebDriver, XPath and CSS selectors, TestNG, Maven, automation framework concepts and practical projects.'],
  ['Should I learn Java before learning Selenium?', 'Java basics help you understand Selenium scripts. Begin with loops, classes, objects and fundamental programming concepts.'],
  ['What is the salary of a Selenium automation tester in Chennai?', 'Salary varies by employer, skills, experience and role. Java, Selenium and project experience can help you prepare for testing opportunities.'],
  ['How can I become a Selenium automation tester?', 'Learn testing and Java fundamentals, practise Selenium WebDriver and TestNG, work with Maven, build practical projects and prepare for interviews.'],
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="wd-eyebrow"><span className="wd-pulse-dot" />{children}</span>
}
function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="wd-section-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
}

function SeleniumLeadForm() {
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
        course: 'Selenium Automation Testing',
        subject: 'Selenium Training in Chennai enquiry',
        message: `Selenium course enquiry. Preferred learning mode: ${mode}. Please share the latest fees, duration, batch timings, Java and WebDriver syllabus, TestNG/Maven projects and placement assistance details.`,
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
    <h3>Talk to Our Selenium Course Advisor</h3>
    <p>Ask about Java, Selenium WebDriver, TestNG, Maven, fees and upcoming batches.</p>
    <label htmlFor="se-name">Full name</label>
    <input id="se-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={150}
      value={name} onChange={event => setName(filterName(event.target.value))} placeholder="Enter your full name" />
    <label htmlFor="se-email">Email address</label>
    <input id="se-email" name="email" type="email" autoComplete="email" required maxLength={254}
      value={email} onChange={event => setEmail(filterEmail(event.target.value))} placeholder="you@example.com" />
    <label htmlFor="se-phone">Mobile number</label>
    <div className="wd-phone-field"><span>+91</span><input id="se-phone" name="phone" type="tel" autoComplete="tel-national"
      required inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" maxLength={10}
      value={phone} onChange={event => setPhone(filterPhone(event.target.value))} placeholder="9876543210" /></div>
    <fieldset className="wd-mode"><legend>Preferred learning mode</legend>
      <label><input type="radio" name="se-mode" checked={mode === 'Classroom'} onChange={() => setMode('Classroom')} /> Classroom</label>
      <label><input type="radio" name="se-mode" checked={mode === 'Online'} onChange={() => setMode('Online')} /> Online</label>
    </fieldset>
    {message && <p className="wd-form-message" role="status" aria-live="polite">{message}</p>}
    <button className="wd-primary wd-form-button" type="submit" disabled={submitting}>
      {submitting ? 'Submitting securely…' : 'Request Selenium Course Details'} <ArrowRight size={17}/>
    </button>
    <small>We will contact you about XpertsEdge training. The existing MSG91 OTP verification is used when enabled in the website configuration.</small>
  </form>
}

export default function SeleniumTrainingLanding() {
  // Dedicated course pages prevent the timed global popup from covering their own lead form.
  // Shared registration components and session logic are otherwise untouched.
  useEffect(() => {
    try { sessionStorage.setItem('reg_popup_seen', '1') } catch { /* Storage can be disabled. */ }
  }, [])

  return <main className="wd-page se-page">
    <section className="wd-hero wd-grid-pattern">
      <div className="wd-orb wd-orb-one" aria-hidden="true"/><div className="wd-orb wd-orb-two" aria-hidden="true"/>
      <div className="wd-container wd-hero-grid">
        <div className="wd-hero-content">
          <Eyebrow>JAVA · SELENIUM WEBDRIVER · TESTNG · MAVEN</Eyebrow>
          <nav className="wd-breadcrumb" aria-label="Breadcrumb"><span>Training Services</span><span>/</span><span>Selenium Training</span></nav>
          <h1>Selenium Training<br/><span>in Chennai</span></h1>
          <p className="wd-hero-lead">Build job-relevant automation testing skills with Java, Selenium WebDriver and real-time browser testing projects.</p>
          <p className="wd-hero-copy">Start with software testing and Java basics, then learn browser automation, TestNG, Maven and reusable automation frameworks. Suitable for freshers and working professionals.</p>
          <div className="wd-hero-actions">
            <a href="#se-syllabus" className="wd-primary">Explore Selenium Syllabus <ArrowRight size={18}/></a>
            <a href="#enquire" className="wd-secondary">Talk to a Course Advisor <ArrowUpRight size={17}/></a>
          </div>
          <div className="wd-hero-metrics">
            <span><CheckCircle2 size={16}/> Beginner Friendly</span>
            <span><MonitorCheck size={16}/> Browser Automation</span>
            <span><BadgeCheck size={16}/> Interview Preparation</span>
          </div>
        </div>
        <div className="wd-hero-visual" aria-label="Illustrative Selenium and Java test code, not a running browser test">
          <div className="wd-terminal-top"><span><i/><i/><i/></span><b>selenium-lab / automation-workspace</b><span>● DEMO</span></div>
          <div className="wd-terminal-tabs" aria-hidden="true"><span><FileCode2 size={14}/> LoginTest.java</span><small>JAVA · WEBDRIVER</small></div>
          <div className="wd-terminal-body" aria-hidden="true">
            <div className="wd-code-line"><span>01</span><code><em>// Selenium with TestNG</em></code></div>
            <div className="wd-code-line"><span>02</span><code><b>@Test</b></code></div>
            <div className="wd-code-line"><span>03</span><code><b>public void</b> verifyLogin() {'{'}</code></div>
            <div className="wd-code-line"><span>04</span><code>  driver.get(baseUrl);</code></div>
            <div className="wd-code-line"><span>05</span><code>  login.enterUsername();</code></div>
            <div className="wd-code-line"><span>06</span><code>  login.enterPassword();</code></div>
            <div className="wd-code-line"><span>07</span><code>  login.clickSignIn();</code></div>
            <div className="wd-code-line"><span>08</span><code>  assertTrue(login.isOpen());</code></div>
            <div className="wd-code-line"><span>09</span><code>{'}'}</code></div>
            <div className="wd-code-line"><span>10</span><code><span className="wd-terminal-cursor">▋</span></code></div>
          </div>
          <div className="wd-terminal-bottom"><span><span className="wd-live-dot"/> TEST AUTOMATION WORKSPACE</span><span>WRITE · RUN · VERIFY</span></div>
          <div className="wd-terminal-floating"><ShieldCheck size={22}/><span><strong>Test. Automate. Improve.</strong><small>From Java basics to maintainable tests.</small></span></div>
        </div>
      </div>
    </section>

    <section className="wd-strip" id="se-intro"><div className="wd-container">
      <div className="wd-strip-head"><Eyebrow>WEB AUTOMATION FOUNDATIONS</Eyebrow><h2>Learn How Selenium Automates Browser Testing</h2>
        <p>Selenium WebDriver helps testers automate browser actions and check website behaviour. Learn Java, testing fundamentals and the tools used to structure test cases and frameworks.</p></div>
      <div className="wd-strip-grid se-track-grid">{stack.map(item => { const Icon = item.icon; return <article className="wd-strip-card" key={item.title}><Icon size={22}/><strong>{item.title}</strong><small>{item.description}</small></article> })}</div>
    </div></section>

    <section className="wd-section" id="se-benefits"><div className="wd-container">
      <SectionHeading label="WHY XPERTSEDGE" title="Why Choose XpertsEdge for Selenium Training?" description="Learn step by step with trainer guidance, practical classes and career preparation support." />
      <div className="wd-benefits-grid">{benefits.map(item => { const Icon = item.icon; return <article className="wd-benefit" key={item.title}><Icon size={23}/><h3>{item.title}</h3><p>{item.description}</p></article> })}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="se-syllabus"><div className="wd-container">
      <SectionHeading label="STRUCTURED LEARNING PATH" title="Selenium Automation Testing Course Syllabus" description="Six progressive modules: testing fundamentals, Java, WebDriver, TestNG and Maven, framework development and practical projects." />
      <div className="wd-pillar-grid se-syllabus-grid">{modules.map(module => { const Icon = module.icon; return <article className={`wd-pillar-card wd-tone-${module.tone}`} key={module.number}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={22}/></div><span>MODULE {module.number}</span></div>
        <h3>{module.title}</h3><p>{module.description}</p>
        <ul>{module.items.map(item => <li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
      </article> })}</div>
    </div></section>

    <section className="wd-section" id="se-framework"><div className="wd-container">
      <SectionHeading label="TOOLS & FRAMEWORKS" title="Build Maintainable Selenium Test Automation" description="Move from individual scripts to structured test suites using Selenium, TestNG, Maven and Page Object Model concepts." />
      <div className="se-framework-layout">
        <div className="se-framework-steps">
          <article><span>01</span><div><h3>Find and interact with elements</h3><p>Use browser locators, XPath and CSS selectors, waits, windows and alerts.</p></div></article>
          <article><span>02</span><div><h3>Write and organise tests</h3><p>Use Java methods, TestNG annotations, test assertions and execution groups.</p></div></article>
          <article><span>03</span><div><h3>Reuse with Page Object Model</h3><p>Keep test data, page interactions and reports organised through a maintainable framework.</p></div></article>
        </div>
        <aside className="se-framework-aside"><Terminal size={31}/><Eyebrow>FRAMEWORK LEARNING</Eyebrow><h3>From scripts to a test suite</h3><p>Practise data-driven, POM and hybrid framework concepts. Explore logging, reports, dependencies and repeated execution.</p><a href="#se-practice" className="wd-secondary">Explore Project Practice <ArrowRight size={16}/></a></aside>
      </div>
    </div></section>

    <section className="wd-section wd-section-dark" id="se-practice"><div className="wd-container">
      <SectionHeading label="HANDS-ON LEARNING" title="Selenium Practical Training with Real-Time Projects" description="Practise testing realistic website functions and learn how to record and report test outcomes." />
      <div className="wd-project-grid se-project-grid">{practices.map(project => { const Icon = project.icon; return <article className="wd-project-card" key={project.title}>
        <div className="wd-project-top"><Icon size={21}/><small>{project.tag}</small></div><h3>{project.title}</h3><p>{project.description}</p><span><CheckCircle2 size={14}/> Guided practical exercise</span>
      </article> })}</div>
    </div></section>

    <section className="wd-section" id="se-audience"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>WHO CAN JOIN</Eyebrow><h2>Selenium Testing for Beginners and Professionals</h2><p>No previous Selenium experience is required. Learn from testing and Java basics and move towards automation.</p>
        {audience.map(([title, description]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
      </article>
      <article className="wd-career-box"><Eyebrow>PLACEMENT ASSISTANCE</Eyebrow><h2>Prepare for Your Next Testing Interview</h2><p>Build confidence with resume support, Java and Selenium questions, mock interviews and project explanations.</p>
        {placement.map(([title, description]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
        <small>Placement assistance supports job preparation and does not guarantee employment.</small>
      </article>
    </div></section>

    <section className="wd-section wd-section-dark" id="se-careers"><div className="wd-container">
      <SectionHeading label="CAREER OPPORTUNITIES" title="Career Paths After Selenium Training" description="Explore software testing and QA automation roles based on your skills, practical work and experience." />
      <div className="se-careers-layout">
        <article className="wd-career-box"><h3>Roles to explore</h3><p>Depending on your skills and experience, you can prepare for the following job paths.</p>
          <div className="wd-role-tags">{careers.map(role => <span key={role}><Check size={13}/>{role}</span>)}</div>
        </article>
        <article className="se-salary-box"><BriefcaseBusiness size={27}/><h3>What is a Selenium Tester&apos;s Salary in Chennai?</h3><p>Your salary depends on experience, Java and Selenium skills, project work and the hiring company. No fixed salary or job outcome is guaranteed.</p><a className="wd-secondary" href="#enquire">Get Career Guidance <ArrowUpRight size={16}/></a></article>
      </div>
    </div></section>

    <section className="wd-section" id="se-details"><div className="wd-container">
      <SectionHeading label="COURSE INFORMATION" title="Selenium Training Course Details" description="A structured learning path for Java-based browser automation, test management and practical project work." />
      <div className="se-course-card"><div className="se-course-table" role="region" aria-label="Selenium course information" tabIndex={0}>
        <table><tbody>{courseDetails.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>
      </div><div className="se-course-cta"><CalendarDays size={26}/><h3>Fees, duration & next batches</h3><p>Course fees and schedules may vary. Contact XpertsEdge Technologies for current course duration, batch timings and course details.</p><a href="#enquire" className="wd-primary">Enquire About Selenium Course <ArrowRight size={16}/></a></div></div>
    </div></section>

    <section className="wd-section wd-section-dark" id="se-faq"><div className="wd-container">
      <SectionHeading label="YOUR QUESTIONS" title="Selenium Training — Frequently Asked Questions" description="Common questions about Selenium, Java, TestNG, Maven, fees, placements and career preparation." />
      <div className="wd-faq-grid">{faqs.map(([question, answer]) => <details className="wd-faq" key={question}><summary>{question}<ChevronDown size={17}/></summary><p>{answer}</p></details>)}</div>
    </div></section>

    <section className="wd-section wd-end-section" id="enquire"><div className="wd-container"><div className="wd-end-card">
      <div className="wd-end-copy"><Eyebrow>START YOUR SELENIUM JOURNEY</Eyebrow><h2>Join Selenium Training in Chennai Today</h2><p>Learn Java, Selenium WebDriver, TestNG and Maven through hands-on practice and practical web automation projects at XpertsEdge Technologies.</p>
        <div className="wd-end-bullets"><span><CheckCircle2 size={18}/> WebDriver and Java foundations</span><span><CheckCircle2 size={18}/> Practical project-based learning</span><span><CheckCircle2 size={18}/> Resume and interview guidance</span></div>
        <span className="wd-location"><Globe2 size={16}/> Anna Nagar, Chennai · Course and batch enquiries</span>
      </div>
      <SeleniumLeadForm />
    </div></div></section>
  </main>
}
