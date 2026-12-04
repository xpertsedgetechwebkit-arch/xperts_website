'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness, Check,
  CheckCircle2, ChevronDown, Code2, Coffee, Database, FileCode2,
  Globe2, GraduationCap, Laptop, Monitor,
  Rocket, Server, Clock3,
  CalendarDays, MessageCircle, Wrench,
} from 'lucide-react'
import { submitContactOrDemoLead } from '@/lib/leadSubmission'
import { filterEmail, filterName, filterPhone, formatPhoneWithCode } from '@/lib/formFilters'

const syllabus = [
  {
    number: '01', title: 'Core Java & Advanced Java', icon: Coffee, tone: 'green',
    description: 'Start with Java programming fundamentals and advance into application development concepts.',
    items: [
      'Java basics and syntax', 'Variables and data types', 'Operators and loops',
      'Classes and objects', 'Object-Oriented Programming (OOP)',
      'Inheritance and polymorphism', 'Exception handling',
      'Collections Framework', 'Multithreading', 'JDBC', 'Servlets and JSP',
    ],
  },
  {
    number: '02', title: 'Frontend Development', icon: Monitor, tone: 'cyan',
    description: 'Learn to create responsive, interactive interfaces for modern web applications.',
    items: [
      'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Responsive web design',
      'DOM manipulation', 'React JS', 'React components', 'React Hooks', 'API integration',
    ],
  },
  {
    number: '03', title: 'Backend with Spring Boot', icon: Server, tone: 'lime',
    description: 'Build Java-powered backend services and connect application features securely.',
    items: [
      'Spring Framework', 'Spring Boot', 'Spring MVC', 'REST API development',
      'Spring Data JPA', 'Hibernate', 'Dependency Injection',
      'Microservices basics', 'User login and security', 'Backend development',
    ],
  },
  {
    number: '04', title: 'Database Training with MySQL', icon: Database, tone: 'green',
    description: 'Understand how application data is stored, retrieved, updated and related.',
    items: [
      'MySQL basics', 'Creating databases', 'SQL commands', 'Joins and subqueries',
      'Database relationships', 'CRUD operations', 'Java database connectivity',
    ],
  },
  {
    number: '05', title: 'Development Tools', icon: Wrench, tone: 'cyan',
    description: 'Practice with tools used for daily coding, collaboration, testing and deployment.',
    items: [
      'Eclipse', 'IntelliJ IDEA', 'Visual Studio Code', 'Git and GitHub',
      'Maven', 'Postman', 'Application testing', 'Deployment basics',
    ],
  },
] as const

const benefits = [
  { title: 'Expert Trainers', description: 'Learn from trainers with industry knowledge.', icon: GraduationCap },
  { title: 'Simple Lessons', description: 'Understand each topic with easy examples.', icon: BookOpen },
  { title: 'Practical Classes', description: 'Write code and practise every day.', icon: Code2 },
  { title: 'Real-Time Projects', description: 'Build web applications using Java technologies.', icon: Laptop },
  { title: 'Placement Assistance', description: 'Get guidance with resumes and interviews.', icon: BriefcaseBusiness },
  { title: 'Interview Training', description: 'Practise coding questions and mock interviews.', icon: Award },
  { title: 'Flexible Batches', description: 'Ask about available weekday and weekend classes.', icon: CalendarDays },
] as const

const projects = [
  { title: 'Student Management System', group: 'JAVA + DATABASE', description: 'Manage student details, course information and records.', icon: GraduationCap, tone: 'green' },
  { title: 'Employee Management System', group: 'WEB APPLICATION', description: 'Maintain employee records, departments and attendance details.', icon: BriefcaseBusiness, tone: 'cyan' },
  { title: 'Online Shopping Application', group: 'FULL-STACK PROJECT', description: 'Build a shopping experience with products, login, carts and orders.', icon: Laptop, tone: 'lime' },
  { title: 'Appointment Booking System', group: 'API + DATABASE', description: 'Create a booking website where users can view slots and book appointments.', icon: CalendarDays, tone: 'green' },
] as const

const audience = [
  ['College Students', 'Learn coding before finishing college.'],
  ['Freshers', 'Build practical skills for entry-level IT jobs.'],
  ['Working Professionals', 'Learn new tools and improve existing skills.'],
  ['Non-IT Graduates', 'Start with Java programming fundamentals.'],
  ['Career Switchers', 'Learn coding and explore software development roles.'],
] as const

const careerRoles = [
  'Java Full Stack Developer', 'Junior Java Developer', 'Java Backend Developer',
  'Spring Boot Developer', 'Frontend Developer', 'Software Engineer',
  'Web Application Developer',
] as const

const placement = [
  'Resume writing help', 'Java interview questions', 'Coding practice',
  'Mock interviews', 'Aptitude training', 'Communication skills guidance', 'Job updates',
] as const

const faqs = [
  ['Which is the best Java Full Stack Course in Chennai?', 'Look for a course with a clear syllabus, practical classes, experienced trainers, project work and placement support. Student reviews can also help you choose.'],
  ['What topics are covered in a Java Full Stack Course?', 'The course covers Core Java, Advanced Java, HTML, CSS, JavaScript, React JS, Spring Boot, Hibernate, MySQL and REST APIs.'],
  ['Is Java Full Stack Development good for freshers?', 'Yes. Freshers can begin with Java fundamentals and build toward entry-level developer opportunities through practice and projects.'],
  ['How long does Java Full Stack Training take?', 'The duration depends on the syllabus, training hours and batch schedule. Contact our team for the current batch details.'],
  ['Does Java Full Stack Training include placement assistance?', 'Placement assistance may include resume guidance, mock interviews, coding practice and job updates. Placement is not guaranteed.'],
  ['Can non-IT students learn Java Full Stack Development?', 'Yes. Non-IT students can start with basic programming and gradually progress to advanced concepts.'],
  ['What is the difference between Java Full Stack and Java Backend Development?', 'Java backend development concentrates on server-side application logic. Full stack development covers frontend and backend development.'],
  ['Which technologies are used in Java Full Stack Development?', 'Common technologies include Java, Spring Boot, Hibernate, React JS, HTML, CSS, JavaScript, MySQL and Git.'],
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="wd-eyebrow"><span className="wd-pulse-dot" />{children}</span>
}

function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="wd-section-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
}

function CourseLeadForm() {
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
        course: 'Java Full Stack',
        message: `Java Full Stack course enquiry. Preferred learning mode: ${mode}. Interested in fees, duration and upcoming batches.`,
        subject: 'Java Full Stack course enquiry',
      }, 'registration', leadId.current)
      try {
        sessionStorage.setItem('xpertsedge_thank_you_v1', JSON.stringify({
          source: 'registration', notice: delivery.notice, createdAt: Date.now(),
        }))
        sessionStorage.setItem('reg_popup_seen', '1')
      } catch {
        // Lead was accepted by the existing API; avoid accidental duplicate submission.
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
    <h3>Talk to Our Java Course Advisor</h3>
    <p>Enquire about fees, duration, batches, online or classroom training and placement assistance.</p>
    <label htmlFor="jfs-name">Full name</label>
    <input id="jfs-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={150}
      value={name} onChange={e => setName(filterName(e.target.value))} placeholder="Enter your full name" />
    <label htmlFor="jfs-email">Email address</label>
    <input id="jfs-email" name="email" type="email" autoComplete="email" required maxLength={254}
      value={email} onChange={e => setEmail(filterEmail(e.target.value))} placeholder="you@example.com" />
    <label htmlFor="jfs-phone">Mobile number</label>
    <div className="wd-phone-field"><span>+91</span><input id="jfs-phone" name="phone" type="tel" autoComplete="tel-national"
      required inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid Indian mobile number starting with 6, 7, 8 or 9"
      maxLength={10} value={phone} onChange={e => setPhone(filterPhone(e.target.value))} placeholder="9876543210" /></div>
    <fieldset className="wd-mode"><legend>Preferred learning mode</legend>
      <label><input type="radio" name="jfs-mode" checked={mode === 'Classroom'} onChange={() => setMode('Classroom')} /> Classroom</label>
      <label><input type="radio" name="jfs-mode" checked={mode === 'Online'} onChange={() => setMode('Online')} /> Online</label>
    </fieldset>
    {message && <p className="wd-form-message" role="status" aria-live="polite">{message}</p>}
    <button className="wd-primary wd-form-button" type="submit" disabled={submitting}>
      {submitting ? 'Submitting securely…' : 'Request Course Details'} <ArrowRight size={17}/>
    </button>
    <small>We will contact you about XpertsEdge training. OTP verification appears if enabled in the existing website configuration.</small>
  </form>
}

export default function JavaFullStackLanding() {
  // Match the Web Development page: its inline form should not be covered by
  // the site's automatic registration popup; manual popup controls elsewhere remain unchanged.
  useEffect(() => {
    try { sessionStorage.setItem('reg_popup_seen', '1') } catch { /* Storage may be unavailable in private mode. */ }
  }, [])

  return <main className="wd-page jfs-page">
    <section className="wd-hero wd-grid-pattern">
      <div className="wd-orb wd-orb-one" aria-hidden="true" /><div className="wd-orb wd-orb-two" aria-hidden="true" />
      <div className="wd-container wd-hero-grid">
        <div className="wd-hero-content">
          <Eyebrow>JAVA DEVELOPMENT · PRACTICAL TRAINING · CHENNAI</Eyebrow>
          <nav className="wd-breadcrumb" aria-label="Breadcrumb"><Link href="/training-services">Training Services</Link><span>/</span><span>Java Full Stack</span></nav>
          <h1>Java Full Stack<br/><span>Course in Chennai</span></h1>
          <p className="wd-hero-lead">Build frontend and backend skills with Core Java, Advanced Java, Spring Boot, Hibernate, React JS and MySQL.</p>
          <p className="wd-hero-copy">Start with the basics, practise through real-time projects and prepare for software development opportunities with guidance from XpertsEdge Technologies.</p>
          <div className="wd-hero-actions">
            <a href="#java-syllabus" className="wd-primary">Explore Syllabus <ArrowRight size={18}/></a>
            <a href="#enquire" className="wd-secondary">Talk to Our Course Advisor <ArrowUpRight size={17}/></a>
          </div>
          <div className="wd-hero-metrics">
            <span><CheckCircle2 size={16}/> Beginner-Friendly</span>
            <span><Code2 size={16}/> Practical Coding</span>
            <span><GraduationCap size={16}/> Interview Preparation</span>
          </div>
        </div>
        <div className="wd-hero-visual" aria-label="Java full stack sample code illustration">
          <div className="wd-terminal-top"><span><i/><i/><i/></span><b>java-fullstack / developer-workspace</b><span>● LIVE</span></div>
          <div className="wd-terminal-tabs" aria-hidden="true"><span><FileCode2 size={14}/> Application.java</span><small>src / main / java</small></div>
          <div className="wd-terminal-body">
            <div className="wd-code-line"><span>01</span><code><em>import</em> org.springframework.boot.*;</code></div>
            <div className="wd-code-line"><span>02</span><code><em>import</em> org.springframework.boot.autoconfigure.*;</code></div>
            <div className="wd-code-line"><span>03</span><code>&nbsp;</code></div>
            <div className="wd-code-line"><span>04</span><code><b>@SpringBootApplication</b></code></div>
            <div className="wd-code-line"><span>05</span><code><em>public class</em> <strong>Application</strong> &#123;</code></div>
            <div className="wd-code-line"><span>06</span><code>&nbsp; <em>public static void</em> <b>main</b>(String[] args) &#123;</code></div>
            <div className="wd-code-line"><span>07</span><code>&nbsp;&nbsp; SpringApplication.<b>run</b>(</code></div>
            <div className="wd-code-line"><span>08</span><code>&nbsp;&nbsp;&nbsp; Application.class, args</code></div>
            <div className="wd-code-line"><span>09</span><code>&nbsp;&nbsp; );</code></div>
            <div className="wd-code-line"><span>10</span><code>&nbsp; &#125;</code></div>
            <div className="wd-code-line"><span>11</span><code>&#125; <span className="wd-terminal-cursor">▋</span></code></div>
          </div>
          <div className="wd-terminal-bottom"><span><span className="wd-live-dot"/> JAVA + REACT + MYSQL</span><span>Spring Boot · APIs · Projects</span></div>
          <div className="wd-terminal-floating"><Rocket size={22}/><span><strong>Code. Build. Launch.</strong><small>Learn frontend and backend together</small></span></div>
        </div>
      </div>
    </section>

    <section className="wd-strip"><div className="wd-container">
      <div className="wd-strip-head"><Eyebrow>FULL STACK LEARNING PATH</Eyebrow><h2>From Java Basics to Complete Web Applications</h2><p>Understand how interfaces, Java services, databases and development tools work together.</p></div>
      <div className="wd-strip-grid">
        {[
          {title:'Java Programming',detail:'Core Java · OOP · JDBC',icon:Coffee},
          {title:'Frontend',detail:'HTML · CSS · React JS',icon:Monitor},
          {title:'Spring Boot',detail:'REST APIs · Hibernate · Security',icon:Server},
          {title:'Database & Tools',detail:'MySQL · Git · Maven',icon:Database},
        ].map(x=>{const Icon=x.icon;return <div className="wd-strip-card" key={x.title}><Icon size={21}/><strong>{x.title}</strong><small>{x.detail}</small></div>})}
      </div>
      <p className="wd-strip-foot">Designed for freshers, working professionals and learners starting with basic computer knowledge.</p>
    </div></section>

    <section className="wd-section" id="why-java"><div className="wd-container">
      <SectionHeading label="WHY XPERTSEDGE" title="Why Choose XpertsEdge Technologies?" description="Industry-informed teaching, simple explanations, everyday practice and guidance that supports your learning journey." />
      <div className="wd-benefits-grid">{benefits.map(b=>{const Icon=b.icon;return <article className="wd-benefit" key={b.title}><Icon size={23}/><h3>{b.title}</h3><p>{b.description}</p></article>})}</div>
      <p className="jfs-section-footnote">Our goal is to help you build the practical skills needed to pursue IT roles.</p>
    </div></section>

    <section className="wd-section wd-section-dark" id="java-syllabus"><div className="wd-container">
      <SectionHeading label="COMPLETE COURSE SYLLABUS" title="Java Full Stack Course Syllabus" description="Start with programming basics, build frontend and backend skills, then work with databases and developer tools." />
      <div className="wd-pillar-grid jfs-syllabus-grid">{syllabus.map(s=>{const Icon=s.icon;return <article className={`wd-pillar-card wd-tone-${s.tone}`} key={s.number}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={22}/></div><span>MODULE {s.number}</span></div>
        <h3>{s.title}</h3><p>{s.description}</p>
        <ul>{s.items.map(item=><li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
      </article>})}</div>
    </div></section>

    <section className="wd-section" id="java-projects"><div className="wd-container">
      <SectionHeading label="HANDS-ON PROJECTS" title="Build Real-Time Java Projects" description="Apply classroom concepts to practical applications and learn how websites communicate with databases." />
      <div className="wd-project-grid jfs-project-grid">{projects.map(p=>{const Icon=p.icon;return <article className={`wd-project-card wd-tone-${p.tone}`} key={p.title}>
        <div className="wd-project-top"><Icon size={19}/><small>{p.group}</small></div><h3>{p.title}</h3><p>{p.description}</p><span><CheckCircle2 size={14}/> Practical project work</span>
      </article>})}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="placement"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>CAREER PREPARATION</Eyebrow><h2>Placement Assistance & Interview Training</h2><p>Learning to code is the first step. Our team also helps students prepare for interviews and job opportunities.</p>
        <div className="wd-role-tags">{placement.map(item=><span key={item}><Check size={13}/>{item}</span>)}</div>
        <small>Placement assistance does not guarantee employment. Outcomes depend on skills, interview results and available opportunities.</small>
      </article>
      <article className="wd-career-box"><Eyebrow>WHO CAN JOIN</Eyebrow><h2>Who Can Join This Course?</h2><p>You can begin with basic computer knowledge; advanced coding experience is not required.</p>
        {audience.map(([title,description])=><div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
        <a href="#enquire" className="wd-secondary wd-full">Enquire About Upcoming Batches <ArrowRight size={16}/></a>
      </article>
    </div></section>

    <section className="wd-section" id="java-careers"><div className="wd-container">
      <SectionHeading label="CAREER PATHS" title="Java Full Stack Career Opportunities in Chennai" description="As you build your skills and portfolio, explore frontend, backend and full stack development opportunities." />
      <div className="wd-career-box jfs-career-panel">
        <div className="wd-role-tags">{careerRoles.map(role=><span key={role}><Check size={13}/>{role}</span>)}</div>
        <div className="jfs-career-message"><BriefcaseBusiness size={23}/><div><h3>What Is the Salary of a Java Full Stack Developer in Chennai?</h3><p>Salary depends on your skills, experience, the company and the role. Freshers can explore junior developer opportunities; strong Java, Spring Boot, React and MySQL skills with practical projects can strengthen your applications.</p></div></div>
      </div>
    </div></section>

    <section className="wd-section wd-section-dark" id="fees"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>COURSE DETAILS</Eyebrow><h2>Fees & Duration in Chennai</h2><p>Course fees and duration depend on training hours, syllabus, project work and the current batch schedule. Contact us for the latest details.</p>
        <div className="wd-audience-row"><MessageCircle size={18}/><span><strong>Current Course Fee</strong><small>Ask our advisor for the latest fee structure.</small></span></div>
        <div className="wd-audience-row"><Clock3 size={18}/><span><strong>Course Duration</strong><small>Confirmed based on your selected batch and syllabus.</small></span></div>
        <div className="wd-audience-row"><CalendarDays size={18}/><span><strong>Upcoming Batches</strong><small>Enquire about weekday and weekend schedules.</small></span></div>
        <a href="#enquire" className="wd-primary wd-full">Check Fees & Batches <ArrowRight size={16}/></a>
      </article>
      <article className="wd-career-box"><Eyebrow>FLEXIBLE LEARNING OPTIONS</Eyebrow><h2>Find a Batch That Fits</h2><p>Our course advisor can help you understand the available learning format and services.</p>
        {[
          ['Weekday & Weekend Classes','Ask for the latest batch schedule.'],
          ['Online & Classroom Training','Check which training modes are currently available.'],
          ['Projects & Practice','Understand the practical learning activities.'],
          ['Placement Assistance','Learn about resume and interview support.'],
        ].map(([a,b])=><div className="wd-audience-row" key={a}><CheckCircle2 size={17}/><span><strong>{a}</strong><small>{b}</small></span></div>)}
      </article>
    </div></section>

    <section className="wd-section" id="java-faq"><div className="wd-container">
      <SectionHeading label="QUESTIONS ANSWERED" title="Frequently Asked Questions" description="Useful answers about the Java Full Stack syllabus, prerequisites, training and career preparation." />
      <div className="wd-faq-grid">{faqs.map(([q,a])=><details key={q} className="wd-faq"><summary>{q}<ChevronDown size={17}/></summary><p>{a}</p></details>)}</div>
    </div></section>

    <section className="wd-section wd-end-section wd-section-dark" id="enquire"><div className="wd-container"><div className="wd-end-card">
      <div className="wd-end-copy"><Eyebrow>START YOUR JAVA JOURNEY</Eyebrow><h2>Start Learning Java Full Stack at XpertsEdge Technologies</h2>
        <p>Learn programming step by step, practise coding, build useful web applications and prepare for interviews with our training team.</p>
        <div className="wd-end-bullets"><span><CheckCircle2 size={18}/> Core Java to Spring Boot and React JS</span><span><CheckCircle2 size={18}/> Real-time Java project practice</span><span><CheckCircle2 size={18}/> Resume and interview guidance</span></div>
        <span className="wd-location"><Globe2 size={16}/> Anna Nagar, Chennai · Online and classroom enquiries</span>
      </div>
      <CourseLeadForm />
    </div></div></section>
  </main>
}
