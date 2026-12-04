'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, BriefcaseBusiness, Bug,
  CalendarDays, Check, CheckCircle2, ChevronDown, ClipboardCheck,
  ClipboardList, Code2, Coffee, FileCheck2, FileCode2, FileText,
  FlaskConical, GraduationCap, Laptop, MonitorCheck,
  Rocket, SearchCheck, ShieldCheck, TestTube2,
  Users, Workflow, Globe2,
} from 'lucide-react'
import { submitContactOrDemoLead } from '@/lib/leadSubmission'
import { filterEmail, filterName, filterPhone, formatPhoneWithCode } from '@/lib/formFilters'

const benefits = [
  { title: 'Expert Trainers', description: 'Learn with guidance from trainers who understand software testing and QA workflows.', icon: GraduationCap },
  { title: 'Easy Learning', description: 'Start from foundational concepts and progress to testing tools and automation.', icon: BookOpen },
  { title: 'Live Projects', description: 'Practise tasks drawn from realistic software testing situations.', icon: Laptop },
  { title: 'Practical Classes', description: 'Write test cases, report defects and run testing exercises as you learn.', icon: ClipboardCheck },
  { title: 'Placement Support', description: 'Get support with resumes, interview practice and job preparation.', icon: BriefcaseBusiness },
  { title: 'Flexible Classes', description: 'Ask about available weekday and weekend batch schedules.', icon: CalendarDays },
  { title: 'Career Guidance', description: 'Explore different roles and career paths across software quality assurance.', icon: Rocket },
] as const

const syllabus = [
  {
    number: '01', title: 'Software Testing Basics', icon: BookOpen, tone: 'green',
    description: 'Understand software quality, test processes and the foundation of QA.',
    items: ['Introduction to Software Testing', 'Software Development Life Cycle (SDLC)', 'Software Testing Life Cycle (STLC)', 'Types of Software Testing', 'Levels of Testing', 'Verification and Validation', 'Test Cases and Test Scenarios', 'Bug Life Cycle', 'Basics of Quality Assurance'],
  },
  {
    number: '02', title: 'Manual Testing', icon: ClipboardList, tone: 'cyan',
    description: 'Test websites and applications step by step without automation code.',
    items: ['Introduction to Manual Testing', 'Functional and Non-Functional Testing', 'Smoke and Sanity Testing', 'Regression Testing and Retesting', 'Integration and System Testing', 'User Acceptance Testing (UAT)', 'Bug Reporting', 'Test Case Writing', 'Agile and Scrum'],
  },
  {
    number: '03', title: 'Automation Testing with Selenium', icon: MonitorCheck, tone: 'lime',
    description: 'Build the core skills used to automate repeatable browser tests.',
    items: ['Basics of Automation Testing', 'Selenium WebDriver', 'Selenium Locators', 'Web Elements', 'TestNG Framework', 'Data-Driven Testing', 'Page Object Model (POM)', 'Test Scripts', 'Test Execution'],
  },
  {
    number: '04', title: 'Java for Automation Testing', icon: Coffee, tone: 'green',
    description: 'Learn Java concepts that help you write and maintain automation scripts.',
    items: ['Java Basics', 'Variables and Data Types', 'Loops and Conditions', 'Classes and Objects', 'Object-Oriented Programming (OOP)', 'Arrays and Strings', 'Exception Handling', 'Collections', 'Java Programs'],
  },
  {
    number: '05', title: 'API Testing with Postman', icon: Workflow, tone: 'cyan',
    description: 'Validate API requests and responses and understand how systems exchange data.',
    items: ['Introduction to API Testing', 'REST API Basics', 'GET, POST, PUT and DELETE', 'HTTP Status Codes', 'Request and Response', 'JSON Data', 'API Testing Using Postman', 'API Test Collections'],
  },
  {
    number: '06', title: 'Real-Time Testing Projects', icon: FlaskConical, tone: 'lime',
    description: 'Apply manual, automation and API testing knowledge to practical assignments.',
    items: ['Writing Test Cases', 'Testing Websites and Applications', 'Finding and Reporting Bugs', 'Creating Selenium Test Scripts', 'Testing APIs', 'Preparing Test Reports', 'Project-Based Tasks'],
  },
] as const

const practices = [
  { icon: ClipboardList, tag: 'TEST DESIGN', title: 'Write Test Cases', description: 'Create structured scenarios and test cases for typical application features.' },
  { icon: SearchCheck, tag: 'MANUAL QA', title: 'Explore Application Flows', description: 'Check forms, navigation and expected behaviour in web applications.' },
  { icon: Bug, tag: 'DEFECT TRACKING', title: 'Find and Report Bugs', description: 'Record clear reproduction steps, actual outcomes and expected outcomes.' },
  { icon: Code2, tag: 'AUTOMATION', title: 'Selenium Test Scripts', description: 'Create basic Java and Selenium scripts for repeatable web tests.' },
  { icon: Workflow, tag: 'API TESTING', title: 'Test APIs in Postman', description: 'Use HTTP methods, JSON and response assertions to explore APIs.' },
  { icon: FileText, tag: 'QA EVIDENCE', title: 'Prepare Test Reports', description: 'Summarize testing outcomes and communicate defects and observations.' },
] as const

const audience = [
  ['B.E / B.Tech Graduates', 'Build software QA skills alongside your technical education.'],
  ['B.Sc / BCA / MCA Graduates', 'Learn software testing fundamentals and practical tools.'],
  ['Final-Year Students', 'Develop testing experience before graduation.'],
  ['Freshers', 'Prepare for entry-level software testing opportunities.'],
  ['Career Switchers', 'Start from the basics and explore a new IT career path.'],
  ['Manual Testers', 'Extend your knowledge towards Java and Selenium automation.'],
] as const

const placement = [
  ['Resume Writing Tips', 'Showcase testing knowledge, tools and projects clearly.'],
  ['Technical Interview Practice', 'Review common software testing concepts and scenarios.'],
  ['Mock Interviews', 'Build confidence through available practice sessions.'],
  ['Testing Interview Questions', 'Prepare for manual, automation and API testing discussions.'],
  ['Project Discussions', 'Learn how to present test scenarios and project contributions.'],
  ['Job Application Guidance', 'Understand how to explore suitable QA and testing opportunities.'],
] as const

const roles = ['Manual Tester', 'Software Test Engineer', 'QA Tester', 'Automation Test Engineer', 'Selenium Tester', 'API Tester', 'QA Analyst'] as const

const faqs = [
  ['Which is the best software testing course in Chennai?', 'Look for coverage of Manual Testing, Automation Testing, Selenium, Java and API Testing, alongside live projects and placement support. XpertsEdge Technologies provides training in these areas.'],
  ['Where can I get software testing training in Chennai?', 'XpertsEdge Technologies offers software testing training in Chennai covering manual testing, Java, Selenium and API testing through practical sessions.'],
  ['What is the fee for software testing courses in Chennai?', 'Fees depend on topics, course duration and class mode. Contact our team for current course fees and batches.'],
  ['How long does software testing training take to complete?', 'Duration depends on the chosen syllabus and your learning pace. A complete manual and automation course generally takes longer than a manual-only course.'],
  ['Does software testing training include placement assistance?', 'XpertsEdge Technologies offers resume guidance, interview preparation, mock interviews and job guidance. Placement is not guaranteed.'],
  ['Is software testing a good career choice for freshers?', 'It can be suitable for freshers interested in finding software issues, problem-solving and application quality. Both manual and automation testing roles exist.'],
  ['What topics are covered in a software testing course?', 'Core topics include SDLC, STLC, manual testing, Selenium, Java, TestNG, API testing and practical project work.'],
  ['Should beginners learn manual testing or automation testing first?', 'Starting with manual testing helps you understand test cases, defects and how applications behave before learning Java and Selenium automation.'],
  ['What is the salary of a software tester in Chennai?', 'Salary depends on experience, skills, job role and company. Freshers may start in junior roles and develop additional career options through automation skills.'],
  ['How can I become a job-ready software tester in Chennai?', 'Start with testing fundamentals and test cases, progress through Java, Selenium and API testing, complete projects and practise interview questions.'],
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="wd-eyebrow"><span className="wd-pulse-dot" />{children}</span>
}

function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="wd-section-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
}

function SoftwareTestingLeadForm() {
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
        course: 'Software Testing',
        subject: 'Software Testing Training in Chennai enquiry',
        message: `Software Testing Training enquiry. Preferred learning mode: ${mode}. Please share current fees, course duration, weekday/weekend batches, manual/automation/API syllabus and placement assistance details.`,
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
    <h3>Talk to Our Software Testing Course Advisor</h3>
    <p>Ask about Manual Testing, Selenium, Java, API Testing, course fees and upcoming batches.</p>
    <label htmlFor="st-name">Full name</label>
    <input id="st-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={150}
      value={name} onChange={event => setName(filterName(event.target.value))} placeholder="Enter your full name" />
    <label htmlFor="st-email">Email address</label>
    <input id="st-email" name="email" type="email" autoComplete="email" required maxLength={254}
      value={email} onChange={event => setEmail(filterEmail(event.target.value))} placeholder="you@example.com" />
    <label htmlFor="st-phone">Mobile number</label>
    <div className="wd-phone-field"><span>+91</span><input id="st-phone" name="phone" type="tel" autoComplete="tel-national"
      required inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number"
      maxLength={10} value={phone} onChange={event => setPhone(filterPhone(event.target.value))} placeholder="9876543210" /></div>
    <fieldset className="wd-mode"><legend>Preferred learning mode</legend>
      <label><input type="radio" name="st-mode" checked={mode === 'Classroom'} onChange={() => setMode('Classroom')} /> Classroom</label>
      <label><input type="radio" name="st-mode" checked={mode === 'Online'} onChange={() => setMode('Online')} /> Online</label>
    </fieldset>
    {message && <p className="wd-form-message" role="status" aria-live="polite">{message}</p>}
    <button className="wd-primary wd-form-button" type="submit" disabled={submitting}>
      {submitting ? 'Submitting securely…' : 'Request Software Testing Details'} <ArrowRight size={17}/>
    </button>
    <small>We will contact you about XpertsEdge training. Existing OTP verification is used when enabled in the website configuration.</small>
  </form>
}

export default function SoftwareTestingLanding() {
  // Follow the dedicated course-page pattern: prevent the timed global popup
  // from obscuring the lead form on this page. No shared component is edited.
  useEffect(() => {
    try { sessionStorage.setItem('reg_popup_seen', '1') } catch { /* Storage may be unavailable. */ }
  }, [])

  return <main className="wd-page st-page">
    <section className="wd-hero wd-grid-pattern">
      <div className="wd-orb wd-orb-one" aria-hidden="true"/><div className="wd-orb wd-orb-two" aria-hidden="true"/>
      <div className="wd-container wd-hero-grid">
        <div className="wd-hero-content">
          <Eyebrow>MANUAL TESTING · SELENIUM · JAVA · API TESTING</Eyebrow>
          <nav className="wd-breadcrumb" aria-label="Breadcrumb"><span>Training Services</span><span>/</span><span>Software Testing</span></nav>
          <h1>Software Testing<br/><span>Training in Chennai</span></h1>
          <p className="wd-hero-lead">Learn how to test websites, find defects and improve software quality with practical, career-focused training.</p>
          <p className="wd-hero-copy">Start with testing fundamentals, then learn Manual Testing, Java, Selenium WebDriver, TestNG and API Testing with Postman. Designed for freshers, graduates and working professionals.</p>
          <div className="wd-hero-actions">
            <a href="#st-syllabus" className="wd-primary">Explore Syllabus <ArrowRight size={18}/></a>
            <a href="#enquire" className="wd-secondary">Talk to a Course Advisor <ArrowUpRight size={17}/></a>
          </div>
          <div className="wd-hero-metrics">
            <span><CheckCircle2 size={16}/> Beginner Friendly</span>
            <span><TestTube2 size={16}/> Practical Testing</span>
            <span><BadgeCheck size={16}/> Interview Preparation</span>
          </div>
        </div>
        <div className="wd-hero-visual" aria-label="Illustrative Selenium and Java software testing code, not a running test">
          <div className="wd-terminal-top"><span><i/><i/><i/></span><b>qa-automation / test-workspace</b><span>● DEMO</span></div>
          <div className="wd-terminal-tabs" aria-hidden="true"><span><FileCode2 size={14}/> LoginTest.java</span><small>QA · Testing</small></div>
          <div className="wd-terminal-body" aria-hidden="true">
            <div className="wd-code-line"><span>01</span><code><em>//</em> Selenium with Java</code></div>
            <div className="wd-code-line"><span>02</span><code><b>@Test</b></code></div>
            <div className="wd-code-line"><span>03</span><code><b>public void</b> validLogin() {'{'}</code></div>
            <div className="wd-code-line"><span>04</span><code>  driver.get(baseUrl);</code></div>
            <div className="wd-code-line"><span>05</span><code>  login.enterUser();</code></div>
            <div className="wd-code-line"><span>06</span><code>  login.enterPassword();</code></div>
            <div className="wd-code-line"><span>07</span><code>  login.clickSignIn();</code></div>
            <div className="wd-code-line"><span>08</span><code>  assertTrue(login.isOpen());</code></div>
            <div className="wd-code-line"><span>09</span><code>{'}'}</code></div>
            <div className="wd-code-line"><span>10</span><code>&nbsp;</code></div>
            <div className="wd-code-line"><span>11</span><code><span className="wd-terminal-cursor">▋</span></code></div>
          </div>
          <div className="wd-terminal-bottom"><span><span className="wd-live-dot"/> QUALITY ASSURANCE WORKSPACE</span><span>TEST · FIND · REPORT</span></div>
          <div className="wd-terminal-floating"><ShieldCheck size={22}/><span><strong>Test. Improve. Deliver.</strong><small>From first test case to automation.</small></span></div>
        </div>
      </div>
    </section>

    <section className="wd-strip" id="st-intro"><div className="wd-container">
      <div className="wd-strip-head"><Eyebrow>LEARN SOFTWARE QUALITY</Eyebrow><h2>Build Your Testing Skills</h2>
        <p>Software testing helps teams identify defects, verify functionality and improve the quality of websites and applications. Learn both manual techniques and the foundations of automation.</p></div>
      <div className="wd-strip-grid st-track-grid">
        <article className="wd-strip-card"><ClipboardCheck size={22}/><strong>Manual Testing</strong><small>Learn test scenarios, test cases, bug reporting and QA processes.</small></article>
        <article className="wd-strip-card"><Code2 size={22}/><strong>Java + Selenium</strong><small>Create repeatable browser tests and learn core automation concepts.</small></article>
        <article className="wd-strip-card"><Workflow size={22}/><strong>API Testing</strong><small>Explore HTTP methods, responses and JSON using Postman.</small></article>
        <article className="wd-strip-card"><FileCheck2 size={22}/><strong>Project Practice</strong><small>Test applications and prepare useful testing evidence and reports.</small></article>
      </div>
    </div></section>

    <section className="wd-section" id="st-benefits"><div className="wd-container">
      <SectionHeading label="WHY XPERTSEDGE" title="Why Choose XpertsEdge for Software Testing?" description="Understand concepts through clear explanations, practise with real scenarios and receive guidance for technical interviews."/>
      <div className="wd-benefits-grid">{benefits.map(benefit => { const Icon = benefit.icon; return <article className="wd-benefit" key={benefit.title}>
        <Icon size={23}/><h3>{benefit.title}</h3><p>{benefit.description}</p>
      </article> })}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="st-syllabus"><div className="wd-container">
      <SectionHeading label="STRUCTURED LEARNING PATH" title="Software Testing Course Syllabus" description="Six practical learning modules covering testing fundamentals, manual QA, Java, Selenium automation, Postman and project-based testing."/>
      <div className="wd-pillar-grid st-syllabus-grid">{syllabus.map(module => { const Icon = module.icon; return <article className={`wd-pillar-card wd-tone-${module.tone}`} key={module.number}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={22}/></div><span>MODULE {module.number}</span></div>
        <h3>{module.title}</h3><p>{module.description}</p>
        <ul>{module.items.map(item => <li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
      </article> })}</div>
    </div></section>

    <section className="wd-section" id="st-comparison"><div className="wd-container">
      <SectionHeading label="CHOOSE YOUR TESTING APPROACH" title="Manual Testing vs Automation Testing" description="Both approaches help improve software quality. Understand where each fits and how beginners can progress."/>
      <div className="st-comparison-card" role="region" aria-label="Manual and automation testing comparison" tabIndex={0}>
        <table><thead><tr><th scope="col">Manual Testing</th><th scope="col">Automation Testing</th></tr></thead>
          <tbody><tr><td>A person tests the software</td><td>A tool runs test scripts</td></tr>
            <tr><td>Coding is not needed at first</td><td>Coding skills are useful</td></tr>
            <tr><td>Good for learning testing basics</td><td>Good for repeated tests</td></tr>
            <tr><td>Tests are performed by hand</td><td>Tests run through scripts</td></tr></tbody></table>
      </div>
      <div className="st-path-note"><BookOpen size={23}/><div><h3>What Should Beginners Learn First?</h3><p>Start with manual testing to understand test cases and defect reporting. Then progress to Java and Selenium for automation testing.</p></div></div>
    </div></section>

    <section className="wd-section wd-section-dark" id="st-practice"><div className="wd-container">
      <SectionHeading label="PRACTICAL PROJECTS" title="Learn Testing by Doing" description="Apply concepts through hands-on testing assignments and prepare project evidence like test cases, bug reports and test summaries."/>
      <div className="wd-project-grid st-practice-grid">{practices.map(practice => { const Icon = practice.icon; return <article className="wd-project-card" key={practice.title}>
        <div className="wd-project-top"><Icon size={21}/><small>{practice.tag}</small></div><h3>{practice.title}</h3><p>{practice.description}</p><span><CheckCircle2 size={14}/> Hands-on learning activity</span>
      </article> })}</div>
    </div></section>

    <section className="wd-section" id="st-learners"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>WHO CAN JOIN</Eyebrow><h2>Software Testing Training for Beginners</h2>
        <p>Prior testing experience is not required. Start with basic computer knowledge and an interest in technology.</p>
        {audience.map(([title, description]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
      </article>
      <article className="wd-career-box"><Eyebrow>FLEXIBLE BATCH OPTIONS</Eyebrow><h2>Weekday and Weekend Software Testing Classes</h2>
        <p>Ask about current batch availability, practical sessions and timings that fit your learning schedule.</p>
        <div className="st-option"><CalendarDays size={26}/><div><h3>Weekday Classes</h3><p>Trainer-led testing lessons and guided practice during available weekday batches.</p></div></div>
        <div className="st-option"><Users size={26}/><div><h3>Weekend Classes</h3><p>Explore weekend batch options for students and working professionals.</p></div></div>
        <div className="st-option"><Laptop size={26}/><div><h3>Project-Based Practice</h3><p>Work through testing tasks, test cases, defect reports and project discussions.</p></div></div>
        <a href="#enquire" className="wd-primary wd-full">Ask About Testing Batches <ArrowRight size={16}/></a>
      </article>
    </div></section>

    <section className="wd-section wd-section-dark" id="st-career"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>PLACEMENT ASSISTANCE</Eyebrow><h2>Prepare for Your Testing Interviews</h2>
        <p>Training includes career guidance and available preparation support to help you present your testing skills and projects.</p>
        {placement.map(([title, description]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
        <small>Placement support helps you prepare; employment and selection are not guaranteed.</small>
      </article>
      <article className="wd-career-box"><Eyebrow>CAREER OPPORTUNITIES</Eyebrow><h2>Explore Software Testing Roles</h2>
        <p>Depending on your skills and experience, you may explore roles across manual, automation and API testing.</p>
        <div className="wd-role-tags">{roles.map(role => <span key={role}><Check size={13}/>{role}</span>)}</div>
        <div className="st-path-note st-salary-note"><BriefcaseBusiness size={23}/><div><h3>What Is the Salary of a Software Tester in Chennai?</h3><p>Salary depends on experience, technical skills, employer and role. Freshers may begin in entry-level testing positions and expand their options as they gain project and automation experience.</p></div></div>
      </article>
    </div></section>

    <section className="wd-section" id="st-fees"><div className="wd-container">
      <SectionHeading label="COURSE INFORMATION" title="Software Testing Course Fees & Duration" description="Fees, duration and class schedules depend on the syllabus, your chosen learning mode and the available batch."/>
      <div className="st-details-card">
        <div className="st-details-grid">
          <div><CalendarDays size={24}/><h3>Course Duration</h3><p>A complete manual, Java, Selenium and API testing course may require more time than a manual-only track.</p></div>
          <div><FileText size={24}/><h3>Course Fees</h3><p>Course fees vary with topics, training mode and duration. Contact the team for the latest pricing.</p></div>
          <div><Users size={24}/><h3>Batch Availability</h3><p>Enquire about available weekday and weekend classes and the current training schedule.</p></div>
        </div>
        <div className="st-details-footer"><span><CheckCircle2 size={17}/> Ask for course fees, duration and current batches.</span>
          <a href="#enquire" className="wd-primary">Request Course Information <ArrowRight size={16}/></a></div>
      </div>
    </div></section>

    <section className="wd-section wd-section-dark" id="st-faq"><div className="wd-container">
      <SectionHeading label="YOUR QUESTIONS" title="Software Testing Training — FAQs" description="Answers about learning paths, fees, careers, placement support, schedules and essential testing topics."/>
      <div className="wd-faq-grid">{faqs.map(([question, answer]) => <details key={question} className="wd-faq"><summary>{question}<ChevronDown size={17}/></summary><p>{answer}</p></details>)}</div>
    </div></section>

    <section className="wd-section wd-end-section" id="enquire"><div className="wd-container"><div className="wd-end-card">
      <div className="wd-end-copy"><Eyebrow>START YOUR QA CAREER</Eyebrow><h2>Start Your Software Testing Career Today</h2>
        <p>Learn Manual Testing, Selenium, Java and API Testing at XpertsEdge Technologies. Gain hands-on experience, practise realistic projects and prepare for interviews.</p>
        <div className="wd-end-bullets"><span><CheckCircle2 size={18}/> Testing basics to automation</span><span><CheckCircle2 size={18}/> Practical testing projects</span><span><CheckCircle2 size={18}/> Resume and interview guidance</span></div>
        <span className="wd-location"><Globe2 size={16}/> Anna Nagar, Chennai · Course and batch enquiries</span>
      </div>
      <SoftwareTestingLeadForm />
    </div></div></section>
  </main>
}
