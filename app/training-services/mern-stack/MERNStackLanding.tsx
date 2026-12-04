'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Check, CheckCircle2,
  ChevronDown, Code2, Database, FileCode2, GitBranch, Globe2, GraduationCap,
  Laptop, Layers3, Monitor, Network, Rocket, Server, ShieldCheck,
  CalendarDays, Clock3, MessageCircle, ShoppingCart, ListTodo, Users,
} from 'lucide-react'
import { submitContactOrDemoLead } from '@/lib/leadSubmission'
import { filterEmail, filterName, filterPhone, formatPhoneWithCode } from '@/lib/formFilters'

const benefits = [
  { title: 'Simple Learning', description: 'Learn each topic from the basics, with easy-to-follow explanations.', icon: BookOpen },
  { title: 'Practical Classes', description: 'Write code and practise each concept through hands-on exercises.', icon: Code2 },
  { title: 'Expert Guidance', description: 'Get guidance from technical trainers throughout your learning.', icon: GraduationCap },
  { title: 'Real-Time Projects', description: 'Build web applications that help you connect what you learn.', icon: Laptop },
  { title: 'Beginner Friendly', description: 'Start learning without advanced programming experience.', icon: CheckCircle2 },
  { title: 'Career Guidance', description: 'Prepare resumes, practise technical questions and explore IT roles.', icon: BriefcaseBusiness },
  { title: 'Flexible Batches', description: 'Ask about the available weekday and weekend classes.', icon: CalendarDays },
] as const

const technologies = [
  { title: 'MongoDB', role: 'DATABASE', detail: 'Stores and manages application information using collections and documents.', icon: Database, tone: 'green', code: 'M' },
  { title: 'Express.js', role: 'BACKEND FRAMEWORK', detail: 'Provides routing and middleware for building backend APIs.', icon: Network, tone: 'cyan', code: 'E' },
  { title: 'React.js', role: 'FRONTEND LIBRARY', detail: 'Creates interactive, component-based user interfaces.', icon: Monitor, tone: 'lime', code: 'R' },
  { title: 'Node.js', role: 'JAVASCRIPT RUNTIME', detail: 'Runs JavaScript on the server and powers backend services.', icon: Server, tone: 'green', code: 'N' },
] as const

const syllabus = [
  {
    number: '01', title: 'HTML, CSS and JavaScript', icon: Code2, tone: 'green',
    description: 'Learn how to structure, style and program modern web interfaces.',
    items: ['HTML and website structure', 'CSS styling', 'JavaScript basics', 'ES6 features', 'Events and functions', 'Asynchronous JavaScript'],
  },
  {
    number: '02', title: 'React.js', icon: Monitor, tone: 'cyan',
    description: 'Build interactive pages with reusable components and connect them to APIs.',
    items: ['React fundamentals', 'JSX and components', 'Props and State', 'React Hooks', 'React Router', 'API integration'],
  },
  {
    number: '03', title: 'Node.js and Express.js', icon: Server, tone: 'lime',
    description: 'Develop server-side features, routes, middleware and REST APIs.',
    items: ['Node.js basics', 'Express.js fundamentals', 'REST APIs', 'Routes and middleware', 'User login and authentication', 'Application error handling'],
  },
  {
    number: '04', title: 'MongoDB', icon: Database, tone: 'green',
    description: 'Understand data storage and connect a database to your applications.',
    items: ['Database basics', 'Databases and collections', 'CRUD operations', 'MongoDB queries', 'Mongoose', 'Application database integration'],
  },
  {
    number: '05', title: 'Full Stack Development', icon: Layers3, tone: 'cyan',
    description: 'Bring frontend, backend and database skills together in practical projects.',
    items: ['Frontend and backend integration', 'User login systems', 'Create and use APIs', 'Testing and debugging', 'Git and GitHub', 'Web application deployment'],
  },
] as const

const projects = [
  { title: 'E-commerce Website', group: 'WEB APPLICATION', description: 'Create an online store with products, shopping carts and user accounts.', icon: ShoppingCart, tone: 'green' },
  { title: 'Job Portal', group: 'REACT + API', description: 'Build a website where users can browse and search for job opportunities.', icon: BriefcaseBusiness, tone: 'cyan' },
  { title: 'Student Management System', group: 'FULL-STACK + DATABASE', description: 'Manage student information using frontend pages, backend APIs and a database.', icon: Users, tone: 'lime' },
  { title: 'Task Management App', group: 'MERN PRACTICE', description: 'Build a tool to add, organize and manage daily tasks.', icon: ListTodo, tone: 'green' },
] as const

const audience = [
  ['Freshers', 'Start building development skills for entry-level IT opportunities.'],
  ['College Students', 'Gain practical web development experience before graduation.'],
  ['Working Professionals', 'Improve your coding knowledge and learn modern tools.'],
  ['Career Switchers', 'Explore a path towards software and web development.'],
  ['Frontend Developers', 'Extend your skills into backend and database development.'],
] as const

const roles = [
  'MERN Stack Developer', 'Full Stack Developer', 'React.js Developer',
  'Node.js Developer', 'Frontend Developer', 'Backend Developer', 'JavaScript Developer',
] as const

const faqs = [
  ['Can I learn MERN Stack without coding experience?', 'Yes. The course begins with HTML, CSS and JavaScript fundamentals before introducing React, Node.js, Express.js and MongoDB.'],
  ['What does MERN stand for?', 'MERN stands for MongoDB, Express.js, React.js and Node.js. These technologies work together to build complete web applications using JavaScript.'],
  ['Will I work on practical projects?', 'The course introduces practical project work such as an e-commerce website, job portal, student management system and task management app.'],
  ['How long does MERN Stack training take?', 'The duration depends on the batch and learning schedule. Contact our course advisor for the current timeline.'],
  ['What is the MERN Stack course fee?', 'Course fees may vary with the training plan and batch schedule. Our team can share the latest details.'],
  ['Is placement assistance included?', 'You can enquire about the available resume support, interview preparation and career guidance. Job placement is not guaranteed.'],
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="wd-eyebrow"><span className="wd-pulse-dot" />{children}</span>
}

function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="wd-section-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
}

function MERNLeadForm() {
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
        name: name.trim(), email: email.trim(), phone: formatPhoneWithCode(phone),
        course: 'MERN Stack',
        message: `MERN Stack course enquiry. Preferred learning mode: ${mode}. Interested in fees, duration, batches and placement assistance.`,
        subject: 'MERN Stack course enquiry',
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
    <h3>Talk to Our MERN Course Advisor</h3>
    <p>Enquire about the latest fees, duration, batches and available career guidance.</p>
    <label htmlFor="mern-name">Full name</label>
    <input id="mern-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={150}
      value={name} onChange={e => setName(filterName(e.target.value))} placeholder="Enter your full name" />
    <label htmlFor="mern-email">Email address</label>
    <input id="mern-email" name="email" type="email" autoComplete="email" required maxLength={254}
      value={email} onChange={e => setEmail(filterEmail(e.target.value))} placeholder="you@example.com" />
    <label htmlFor="mern-phone">Mobile number</label>
    <div className="wd-phone-field"><span>+91</span><input id="mern-phone" name="phone" type="tel" autoComplete="tel-national"
      required inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number"
      maxLength={10} value={phone} onChange={e => setPhone(filterPhone(e.target.value))} placeholder="9876543210" /></div>
    <fieldset className="wd-mode"><legend>Preferred learning mode</legend>
      <label><input type="radio" name="mern-mode" checked={mode === 'Classroom'} onChange={() => setMode('Classroom')} /> Classroom</label>
      <label><input type="radio" name="mern-mode" checked={mode === 'Online'} onChange={() => setMode('Online')} /> Online</label>
    </fieldset>
    {message && <p className="wd-form-message" role="status" aria-live="polite">{message}</p>}
    <button className="wd-primary wd-form-button" type="submit" disabled={submitting}>
      {submitting ? 'Submitting securely…' : 'Request MERN Course Details'} <ArrowRight size={17}/>
    </button>
    <small>We will contact you about XpertsEdge training. Existing OTP verification is used when enabled.</small>
  </form>
}

export default function MERNStackLanding() {
  // Match other dedicated course pages: prevent the automatic popup overlay
  // from obscuring this page's built-in enquiry form.
  useEffect(() => {
    try { sessionStorage.setItem('reg_popup_seen', '1') } catch { /* Session storage may be unavailable. */ }
  }, [])

  return <main className="wd-page mern-page">
    <section className="wd-hero wd-grid-pattern">
      <div className="wd-orb wd-orb-one" aria-hidden="true"/><div className="wd-orb wd-orb-two" aria-hidden="true"/>
      <div className="wd-container wd-hero-grid">
        <div className="wd-hero-content">
          <Eyebrow>FRONTEND + BACKEND · HANDS-ON TRAINING · CHENNAI</Eyebrow>
          <nav className="wd-breadcrumb" aria-label="Breadcrumb"><span>Training Services</span><span>/</span><span>MERN Stack</span></nav>
          <h1>MERN Stack<br/><span>Course in Chennai</span></h1>
          <p className="wd-hero-lead">Learn MongoDB, Express.js, React.js and Node.js to build complete websites and web applications.</p>
          <p className="wd-hero-copy">Start with simple lessons, practise coding and build real-time projects with guidance from XpertsEdge Technologies. No advanced coding experience required.</p>
          <div className="wd-hero-actions">
            <a href="#mern-syllabus" className="wd-primary">Explore MERN Syllabus <ArrowRight size={18}/></a>
            <a href="#enquire" className="wd-secondary">Talk to Our Course Advisor <ArrowUpRight size={17}/></a>
          </div>
          <div className="wd-hero-metrics">
            <span><CheckCircle2 size={16}/> Beginner Friendly</span>
            <span><Code2 size={16}/> Practical Classes</span>
            <span><Rocket size={16}/> Real-Time Projects</span>
          </div>
        </div>
        <div className="wd-hero-visual" aria-label="MERN Stack web development code illustration">
          <div className="wd-terminal-top"><span><i/><i/><i/></span><b>mern-workspace / fullstack-app</b><span>● LIVE</span></div>
          <div className="wd-terminal-tabs" aria-hidden="true"><span><FileCode2 size={14}/> server.js</span><small>src / api</small></div>
          <div className="wd-terminal-body">
            <div className="wd-code-line"><span>01</span><code><em>import</em> express <em>from</em> <strong>'express'</strong>;</code></div>
            <div className="wd-code-line"><span>02</span><code><em>import</em> mongoose <em>from</em> <strong>'mongoose'</strong>;</code></div>
            <div className="wd-code-line"><span>03</span><code>&nbsp;</code></div>
            <div className="wd-code-line"><span>04</span><code><em>const</em> app = <b>express</b>();</code></div>
            <div className="wd-code-line"><span>05</span><code>app.<b>use</b>(express.json());</code></div>
            <div className="wd-code-line"><span>06</span><code>&nbsp;</code></div>
            <div className="wd-code-line"><span>07</span><code>app.<b>get</b>(<strong>'/api/projects'</strong>,</code></div>
            <div className="wd-code-line"><span>08</span><code>&nbsp; (req, res) =&gt; &#123;</code></div>
            <div className="wd-code-line"><span>09</span><code>&nbsp;&nbsp; res.<b>json</b>(&#123; stack: <strong>'MERN'</strong> &#125;);</code></div>
            <div className="wd-code-line"><span>10</span><code>&nbsp; &#125;);</code></div>
            <div className="wd-code-line"><span>11</span><code><span className="wd-terminal-cursor">▋</span></code></div>
          </div>
          <div className="wd-terminal-bottom"><span><span className="wd-live-dot"/> REACT + NODE + MONGODB</span><span>Frontend · REST API · Database</span></div>
          <div className="wd-terminal-floating"><Rocket size={22}/><span><strong>Build the entire stack.</strong><small>Four technologies. One learning path.</small></span></div>
        </div>
      </div>
    </section>

    <section className="wd-strip" id="mern-technologies"><div className="wd-container">
      <div className="wd-strip-head"><Eyebrow>UNDERSTAND THE STACK</Eyebrow><h2>What Is MERN Stack Development?</h2>
        <p>MERN combines four technologies to create complete web applications using JavaScript. Learn how the frontend, backend and database work together.</p></div>
      <div className="wd-strip-grid mern-tech-strip">
        {technologies.map(t=>{const Icon=t.icon;return <article className={`wd-strip-card mern-tech-card wd-tone-${t.tone}`} key={t.title}>
          <div className="mern-tech-header"><Icon size={22}/><span>{t.code}</span></div>
          <strong>{t.title}</strong><small>{t.role}</small><p>{t.detail}</p>
        </article>})}
      </div>
      <div className="mern-flow-note"><Network size={18}/><span><strong>How they connect:</strong> React interface → Node.js / Express API → MongoDB data storage.</span></div>
    </div></section>

    <section className="wd-section" id="why-mern"><div className="wd-container">
      <SectionHeading label="WHY XPERTSEDGE" title="Why Choose XpertsEdge for MERN Stack Training?" description="Learn coding concepts step by step with practical sessions, projects and technical guidance."/>
      <div className="wd-benefits-grid">{benefits.map(b=>{const Icon=b.icon;return <article className="wd-benefit" key={b.title}><Icon size={23}/><h3>{b.title}</h3><p>{b.description}</p></article>})}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="mern-syllabus"><div className="wd-container">
      <SectionHeading label="COMPLETE LEARNING PATH" title="MERN Stack Course Syllabus" description="Start with HTML, CSS and JavaScript; then progress through React, Node.js, Express.js, MongoDB and full-stack application development."/>
      <div className="wd-pillar-grid mern-syllabus-grid">{syllabus.map(s=>{const Icon=s.icon;return <article className={`wd-pillar-card wd-tone-${s.tone}`} key={s.number}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={22}/></div><span>MODULE {s.number}</span></div>
        <h3>{s.title}</h3><p>{s.description}</p>
        <ul>{s.items.map(item=><li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
      </article>})}</div>
    </div></section>

    <section className="wd-section" id="mern-projects"><div className="wd-container">
      <SectionHeading label="LEARN BY BUILDING" title="Real-Time MERN Stack Projects" description="Put concepts into practice with applications involving user interfaces, backend logic, APIs and databases." />
      <div className="wd-project-grid mern-project-grid">{projects.map(p=>{const Icon=p.icon;return <article className={`wd-project-card wd-tone-${p.tone}`} key={p.title}>
        <div className="wd-project-top"><Icon size={19}/><small>{p.group}</small></div><h3>{p.title}</h3><p>{p.description}</p><span><CheckCircle2 size={14}/> Project-based learning</span>
      </article>})}</div>
      <p className="mern-section-footnote">These projects help you practise frontend development, database management and API integration.</p>
    </div></section>

    <section className="wd-section wd-section-dark" id="mern-career"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>WHO CAN JOIN</Eyebrow><h2>Begin Your MERN Learning Journey</h2>
        <p>The course is suitable for learners with basic computer knowledge and an interest in coding.</p>
        {audience.map(([title,description])=><div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
      </article>
      <article className="wd-career-box"><Eyebrow>CAREER PATHS</Eyebrow><h2>MERN Stack Career Opportunities</h2>
        <p>Build a portfolio and prepare for frontend, backend and full-stack development roles.</p>
        <div className="wd-role-tags">{roles.map(role=><span key={role}><Check size={13}/>{role}</span>)}</div>
        <div className="mern-career-note"><BriefcaseBusiness size={23}/><div><h3>MERN Stack Developer Salary in Chennai</h3><p>Salary depends on skills, experience, company and role. Practical project experience can help when applying for developer opportunities.</p></div></div>
      </article>
    </div></section>

    <section className="wd-section" id="mern-course-details"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>COURSE INFORMATION</Eyebrow><h2>Fees & Duration</h2>
        <p>The latest course fees and duration depend on the training plan, batch and learning schedule.</p>
        <div className="wd-audience-row"><MessageCircle size={18}/><span><strong>Course Fee</strong><small>Contact the team for the latest fee details.</small></span></div>
        <div className="wd-audience-row"><Clock3 size={18}/><span><strong>Training Duration</strong><small>Ask about the current batch timeline.</small></span></div>
        <div className="wd-audience-row"><CalendarDays size={18}/><span><strong>Flexible Batches</strong><small>Enquire about weekday and weekend availability.</small></span></div>
        <a href="#enquire" className="wd-primary wd-full">Check Fees & Upcoming Batches <ArrowRight size={16}/></a>
      </article>
      <article className="wd-career-box"><Eyebrow>CAREER GUIDANCE</Eyebrow><h2>Placement Assistance & Interview Preparation</h2>
        <p>Ask our team about available career guidance, resume preparation and interview training as part of the course.</p>
        <div className="wd-audience-row"><GraduationCap size={18}/><span><strong>Resume Guidance</strong><small>Present your MERN projects and technical skills clearly.</small></span></div>
        <div className="wd-audience-row"><BookOpen size={18}/><span><strong>Interview Preparation</strong><small>Practise coding and common technical concepts.</small></span></div>
        <div className="wd-audience-row"><GitBranch size={18}/><span><strong>Project Portfolio</strong><small>Show employers applications you have built.</small></span></div>
        <small>Career assistance depends on the selected program. No employment guarantee is implied.</small>
      </article>
    </div></section>

    <section className="wd-section wd-section-dark" id="mern-faq"><div className="wd-container">
      <SectionHeading label="YOUR QUESTIONS" title="MERN Stack Course FAQs" description="Find out about eligibility, the learning path, projects, course fees and training options." />
      <div className="wd-faq-grid">{faqs.map(([q,a])=><details key={q} className="wd-faq"><summary>{q}<ChevronDown size={17}/></summary><p>{a}</p></details>)}</div>
    </div></section>

    <section className="wd-section wd-end-section" id="enquire"><div className="wd-container"><div className="wd-end-card">
      <div className="wd-end-copy"><Eyebrow>START YOUR MERN JOURNEY</Eyebrow><h2>Start Your MERN Stack Developer Career with XpertsEdge Technologies</h2>
        <p>Learn MongoDB, Express.js, React.js and Node.js from the basics, practise coding and build practical applications with our training team.</p>
        <div className="wd-end-bullets"><span><CheckCircle2 size={18}/> MongoDB, Express.js, React.js & Node.js</span><span><CheckCircle2 size={18}/> Hands-on projects and API integration</span><span><CheckCircle2 size={18}/> Resume and interview guidance</span></div>
        <span className="wd-location"><Globe2 size={16}/> Anna Nagar, Chennai · Online and classroom enquiries</span>
      </div>
      <MERNLeadForm />
    </div></div></section>
  </main>
}
