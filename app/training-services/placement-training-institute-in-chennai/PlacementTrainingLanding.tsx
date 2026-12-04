'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BrainCircuit, BriefcaseBusiness,
  CalendarDays, CheckCircle2, ChevronDown, ClipboardCheck,
  Code2, FileText, GraduationCap, Laptop, Lightbulb,
  MessageCircle, MonitorCheck, Rocket, SearchCheck, ShieldCheck,
  Target, Terminal, Globe2,
} from 'lucide-react'
import { submitContactOrDemoLead } from '@/lib/leadSubmission'
import { filterEmail, filterName, filterPhone, formatPhoneWithCode } from '@/lib/formFilters'

const benefits = [
  { title: 'Job-Focused Training', description: 'Build technical and interview skills that are useful when applying for entry-level jobs.', icon: Target },
  { title: 'Aptitude & Reasoning', description: 'Practise numerical, verbal and logical questions used in hiring assessments.', icon: BrainCircuit },
  { title: 'Coding Practice', description: 'Start with programming basics and strengthen your problem-solving ability.', icon: Code2 },
  { title: 'Technical Interviews', description: 'Learn to explain concepts, projects and programming solutions clearly.', icon: MonitorCheck },
  { title: 'Communication Skills', description: 'Practise spoken English, group discussions and HR interview conversations.', icon: MessageCircle },
  { title: 'Resume Guidance', description: 'Present your education, skills and projects in a clear, useful resume.', icon: FileText },
  { title: 'Mock Interviews', description: 'Work through practice assessments and interview-style questions.', icon: ClipboardCheck },
  { title: 'Career & Placement Support', description: 'Understand career options, application preparation and interview processes.', icon: BadgeCheck },
] as const

const modules = [
  { number: '01', title: 'Aptitude and Reasoning Training', icon: BrainCircuit, tone: 'green', description: 'Prepare for the numerical, verbal and logical assessments used during recruitment.', items: ['Quantitative aptitude', 'Logical reasoning', 'Verbal ability', 'Data interpretation', 'Basic mathematics', 'Number systems', 'Time and work', 'Speed, distance and time'] },
  { number: '02', title: 'Technical Skills Training', icon: Laptop, tone: 'cyan', description: 'Strengthen the technical fundamentals often checked in entry-level IT interviews.', items: ['Programming fundamentals', 'Software testing concepts', 'Web development basics', 'Database concepts', 'Explaining technical topics', 'Practical technical exercises'] },
  { number: '03', title: 'Coding and Programming', icon: Code2, tone: 'lime', description: 'Build logical thinking through coding exercises and simple programming problems.', items: ['Writing simple programs', 'Programming basics', 'Coding interview questions', 'Problem-solving exercises', 'Logic-building practice', 'Understanding program output'] },
  { number: '04', title: 'Communication Skills', icon: MessageCircle, tone: 'green', description: 'Learn to express your ideas with more confidence during interviews.', items: ['Spoken English practice', 'Clear professional communication', 'Group discussion practice', 'Self-introduction', 'Common HR interview questions', 'Explaining answers with confidence'] },
  { number: '05', title: 'Technical Interview Preparation', icon: SearchCheck, tone: 'cyan', description: 'Understand interview rounds and practise presenting what you have learnt.', items: ['Technical questions', 'Explaining course concepts', 'Project discussions', 'Practice interviews', 'Basic coding assessments', 'Identifying areas to improve'] },
  { number: '06', title: 'Resume Building and Interview Preparation', icon: FileText, tone: 'lime', description: 'Prepare a clear resume and practise the skills needed to apply for jobs.', items: ['Resume structure', 'Skills and project details', 'Interview preparation tips', 'Mock tests', 'Job application readiness', 'Personal career planning'] },
] as const

// Intentionally informational cards only: no course-page routes are mapped yet.
const courses = [
  { title: 'Software Testing', description: 'Explore manual testing, automation testing, test cases and bug reporting.', icon: ShieldCheck, tag: 'QUALITY ASSURANCE' },
  { title: 'Java Full Stack', description: 'Learn Java, frontend and backend concepts, database basics and web applications.', icon: Code2, tag: 'FULL STACK' },
  { title: 'MERN Stack', description: 'Build websites with MongoDB, Express.js, React.js and Node.js.', icon: Laptop, tag: 'WEB DEVELOPMENT' },
  { title: 'Python Programming', description: 'Understand Python fundamentals and solve introductory coding problems.', icon: Terminal, tag: 'PROGRAMMING' },
  { title: 'AWS Training', description: 'Learn cloud basics, storage, servers and hosting applications using AWS.', icon: Globe2, tag: 'CLOUD' },
  { title: 'DevOps Training', description: 'Explore Git, CI/CD, automation and modern software delivery basics.', icon: Rocket, tag: 'INFRASTRUCTURE' },
] as const

const interviewSteps = [
  { number: '01', title: 'Aptitude assessment', description: 'Practise reasoning, numerical questions and verbal ability.', icon: BrainCircuit },
  { number: '02', title: 'Coding or technical test', description: 'Review programming, databases and your chosen technical skill.', icon: Code2 },
  { number: '03', title: 'Technical interview', description: 'Practise explaining concepts, solutions and project experience.', icon: MonitorCheck },
  { number: '04', title: 'Group discussion & HR', description: 'Improve communication, self-introduction and common interview responses.', icon: MessageCircle },
] as const

const campusActivities = [
  'Solve aptitude questions', 'Improve logical thinking', 'Practise coding',
  'Prepare for technical interviews', 'Take part in group discussions',
  'Write a clear resume', 'Attend mock interviews',
] as const

const audiences = [
  ['Engineering Graduates', 'Improve coding and technical skills while preparing for IT interviews.'],
  ['Final-Year Students', 'Prepare for campus placement drives before graduation.'],
  ['Non-IT Graduates', 'Start with fundamental software and programming skills.'],
  ['Freshers', 'Build aptitude, communication and interview readiness.'],
  ['Job Seekers', 'Refresh technical knowledge and prepare for new opportunities.'],
] as const

const choiceCriteria = [
  ['Course Content', 'Check that the training includes topics relevant to your target jobs.'],
  ['Trainers', 'Understand the trainers’ subject knowledge and practical background.'],
  ['Practical Sessions', 'Look for coding, aptitude and interview exercises.'],
  ['Interview Practice', 'Ask about mock tests and interview preparation sessions.'],
  ['Placement Support', 'Check what career and job-search guidance is available.'],
  ['Student Feedback', 'Read experiences shared by previous learners.'],
  ['Fees & Duration', 'Compare the course plan, training hours and current fees.'],
] as const

const faqs = [
  ['Where can I get placement training in Chennai?', 'XpertsEdge Technologies offers placement preparation in Chennai, including aptitude, coding, technical skills, communication and interview practice.'],
  ['Which is the best placement training institute in Chennai?', 'The right institute depends on your needs. Compare its curriculum, trainers, practical learning, student reviews and placement assistance.'],
  ['Is placement training useful for engineering graduates?', 'Yes. Engineering graduates can improve aptitude, coding, technical understanding and interview skills to prepare for hiring rounds.'],
  ['How long does placement training take?', 'Duration depends on the selected course. Basic aptitude preparation may take a few weeks; technical courses may take several months.'],
  ['Which skills are needed for IT jobs?', 'Coding and problem-solving skills, aptitude and communication are useful. Depending on the role, database and testing knowledge may also be needed.'],
  ['Which courses are useful for freshers?', 'Software testing, Java Full Stack, MERN Stack, Python, AWS and DevOps are learning paths to consider depending on your interests and career plans.'],
  ['How can I prepare for IT company placements in Chennai?', 'Practise aptitude and reasoning, learn a technical skill, solve coding problems, prepare your resume and attend mock interviews.'],
  ['Can non-IT students join placement training?', 'Yes. Non-IT graduates can begin with programming or testing fundamentals and practise aptitude, communication and interview preparation.'],
  ['What is the fee for placement training in Chennai?', 'Fees depend on the chosen course, duration and topics included. Contact XpertsEdge Technologies for current course and fee details.'],
  ['How can I get a job after placement training?', 'Develop the skills needed for your target role, build projects, practise interview questions, prepare a strong resume and apply for suitable vacancies. Placement training does not guarantee employment.'],
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="wd-eyebrow"><span className="wd-pulse-dot" />{children}</span>
}

function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="wd-section-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
}

function PlacementLeadForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [interest, setInterest] = useState('Placement Training')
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
        course: 'Placement Training',
        subject: 'Placement Training Institute in Chennai enquiry',
        message: `Placement training enquiry. Interested in: ${interest}. Preferred learning mode: ${mode}. Please share current placement training programs, aptitude, technical interview practice, course fees, batch timings and available placement support.`,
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
    <h3>Talk to Our Placement Advisor</h3>
    <p>Ask about aptitude practice, job-oriented programs, interviews, fees and upcoming batches.</p>
    <label htmlFor="pt-name">Full name</label>
    <input id="pt-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={150}
      value={name} onChange={event => setName(filterName(event.target.value))} placeholder="Enter your full name" />
    <label htmlFor="pt-email">Email address</label>
    <input id="pt-email" name="email" type="email" autoComplete="email" required maxLength={254}
      value={email} onChange={event => setEmail(filterEmail(event.target.value))} placeholder="you@example.com" />
    <label htmlFor="pt-phone">Mobile number</label>
    <div className="wd-phone-field"><span>+91</span><input id="pt-phone" name="phone" type="tel" autoComplete="tel-national" required
      inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" maxLength={10}
      value={phone} onChange={event => setPhone(filterPhone(event.target.value))} placeholder="9876543210" /></div>
    <label htmlFor="pt-interest">Training interest</label>
    <select id="pt-interest" name="interest" value={interest} onChange={event => setInterest(event.target.value)}>
      <option>Placement Training</option>
      <option>Aptitude &amp; Reasoning</option>
      <option>Coding &amp; Technical Interviews</option>
      <option>Communication &amp; HR Interviews</option>
      <option>Campus Placement Preparation</option>
    </select>
    <fieldset className="wd-mode"><legend>Preferred learning mode</legend>
      <label><input type="radio" name="pt-mode" checked={mode === 'Classroom'} onChange={() => setMode('Classroom')} /> Classroom</label>
      <label><input type="radio" name="pt-mode" checked={mode === 'Online'} onChange={() => setMode('Online')} /> Online</label>
    </fieldset>
    {message && <p className="wd-form-message" role="status" aria-live="polite">{message}</p>}
    <button className="wd-primary wd-form-button" type="submit" disabled={submitting}>
      {submitting ? 'Submitting securely…' : 'Request Placement Training Details'} <ArrowRight size={17}/>
    </button>
    <small>We will contact you about XpertsEdge training. The existing MSG91 OTP verification applies if enabled in the website configuration.</small>
  </form>
}

export default function PlacementTrainingLanding() {
  // Match existing standalone course-page experience without altering the global registration component.
  useEffect(() => {
    try { sessionStorage.setItem('reg_popup_seen', '1') } catch { /* Session storage may be disabled. */ }
  }, [])

  return <main className="wd-page placement-page">
    <section className="wd-hero wd-grid-pattern">
      <div className="wd-orb wd-orb-one" aria-hidden="true"/><div className="wd-orb wd-orb-two" aria-hidden="true"/>
      <div className="wd-container wd-hero-grid">
        <div className="wd-hero-content">
          <Eyebrow>APTITUDE · CODING · COMMUNICATION · INTERVIEWS</Eyebrow>
          <nav className="wd-breadcrumb" aria-label="Breadcrumb"><span>Training Services</span><span>/</span><span>Placement Training</span></nav>
          <h1>Placement Training<br/><span>Institute in Chennai</span></h1>
          <p className="wd-hero-lead">Build the technical, aptitude and interview skills you need to prepare for your first IT job.</p>
          <p className="wd-hero-copy">XpertsEdge Technologies offers practical placement preparation for freshers, final-year students, graduates and job seekers — from coding and reasoning to communication, resumes and mock interviews.</p>
          <div className="wd-hero-actions">
            <a href="#pt-programs" className="wd-primary">Explore Placement Programs <ArrowRight size={18}/></a>
            <a href="#enquire" className="wd-secondary">Talk to Our Advisor <ArrowUpRight size={17}/></a>
          </div>
          <div className="wd-hero-metrics">
            <span><CheckCircle2 size={16}/> Aptitude Practice</span>
            <span><Code2 size={16}/> Coding &amp; Technical Skills</span>
            <span><GraduationCap size={16}/> Mock Interviews</span>
          </div>
        </div>
        <div className="wd-hero-visual pt-hero-board" aria-label="Illustration of a placement preparation workspace">
          <div className="wd-terminal-top"><span><i/><i/><i/></span><b>placement-lab / preparation-workspace</b><span>● TRAINING</span></div>
          <div className="wd-terminal-tabs" aria-hidden="true"><span><ClipboardCheck size={14}/> interview-readiness</span><small>LEARN · PRACTISE · PREPARE</small></div>
          <div className="pt-board-body" aria-hidden="true">
            <div className="pt-board-title"><small>YOUR PREPARATION PATH</small><strong>Build skills for the next opportunity.</strong></div>
            <div className="pt-board-row"><span>01</span><BrainCircuit size={21}/><div><strong>Aptitude &amp; reasoning</strong><small>Numbers · logic · verbal</small></div><CheckCircle2 size={18}/></div>
            <div className="pt-board-row"><span>02</span><Code2 size={21}/><div><strong>Technical &amp; coding</strong><small>Programming · databases</small></div><CheckCircle2 size={18}/></div>
            <div className="pt-board-row"><span>03</span><MessageCircle size={21}/><div><strong>Communication &amp; HR</strong><small>Speaking · group discussion</small></div><CheckCircle2 size={18}/></div>
            <div className="pt-board-row"><span>04</span><FileText size={21}/><div><strong>Resume &amp; mock interviews</strong><small>Practise · present · prepare</small></div><CheckCircle2 size={18}/></div>
          </div>
          <div className="wd-terminal-bottom"><span><span className="wd-live-dot"/> PROJECT-BASED PREPARATION</span><span>SKILLS · PRACTICE · CAREER</span></div>
          <div className="wd-terminal-floating"><Rocket size={22}/><span><strong>Learn. Practise. Prepare.</strong><small>Placement-focused training for freshers.</small></span></div>
        </div>
      </div>
    </section>

    <section className="wd-strip" id="pt-overview"><div className="wd-container">
      <div className="wd-strip-head"><Eyebrow>BUILD YOUR FUTURE IN IT</Eyebrow><h2>More Than a Degree — Develop Job-Ready Skills</h2>
        <p>Companies also assess coding, aptitude, communication and interview skills. Our structured training helps learners practise these areas and prepare for real hiring processes.</p></div>
      <div className="wd-strip-grid">
        {[
          { title: 'Aptitude & Reasoning', description: 'Quantitative, verbal, logical and data interpretation practice.', icon: BrainCircuit },
          { title: 'Technical Skills', description: 'Programming, testing, database and web development fundamentals.', icon: Laptop },
          { title: 'Communication', description: 'Spoken English, group discussions and HR interview practice.', icon: MessageCircle },
          { title: 'Career Preparation', description: 'Resumes, mock interviews, job-search guidance and readiness.', icon: BriefcaseBusiness },
        ].map(item => { const Icon = item.icon; return <article className="wd-strip-card" key={item.title}><Icon size={22}/><strong>{item.title}</strong><small>{item.description}</small></article> })}
      </div>
    </div></section>

    <section className="wd-section" id="pt-benefits"><div className="wd-container">
      <SectionHeading label="WHY XPERTSEDGE" title="Why Choose XpertsEdge for Placement Training?" description="Simple teaching, practical exercises and guided preparation to help students build relevant skills for IT hiring." />
      <div className="wd-benefits-grid pt-benefits-grid">{benefits.map(item => { const Icon = item.icon; return <article className="wd-benefit" key={item.title}><Icon size={23}/><h3>{item.title}</h3><p>{item.description}</p></article> })}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="pt-programs"><div className="wd-container">
      <SectionHeading label="PLACEMENT LEARNING PATH" title="Six Placement Training Programs for Freshers" description="Start with aptitude and core IT skills, then build communication, interview and resume preparation through step-by-step practice." />
      <div className="wd-pillar-grid pt-syllabus-grid">{modules.map(module => { const Icon = module.icon; return <article className={`wd-pillar-card wd-tone-${module.tone}`} key={module.number}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={22}/></div><span>MODULE {module.number}</span></div>
        <h3>{module.title}</h3><p>{module.description}</p>
        <ul>{module.items.map(item => <li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
      </article> })}</div>
    </div></section>

    <section className="wd-section" id="pt-courses"><div className="wd-container">
      <SectionHeading label="JOB-ORIENTED COURSES" title="Explore IT Skills That Support Career Goals" description="Choose a technical path based on the role you want to pursue. These cards describe training areas and do not yet navigate to other course pages." />
      <div className="wd-project-grid pt-course-grid">{courses.map(course => { const Icon = course.icon; return <article className="wd-project-card" key={course.title}>
        <div className="wd-project-top"><Icon size={22}/><small>{course.tag}</small></div>
        <h3>{course.title}</h3><p>{course.description}</p><span><CheckCircle2 size={14}/> Career-focused learning path</span>
      </article> })}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="pt-interviews"><div className="wd-container">
      <SectionHeading label="INTERVIEW PREPARATION" title="Prepare for Each Stage of the Hiring Process" description="IT recruitment may involve aptitude tests, coding rounds, technical interviews, group discussions and HR conversations. Practise the skills used in each stage." />
      <div className="pt-interview-grid">{interviewSteps.map(step => { const Icon = step.icon; return <article className="pt-interview-card" key={step.number}><span className="pt-step-number">{step.number}</span><Icon size={25}/><h3>{step.title}</h3><p>{step.description}</p></article> })}</div>
      <div className="pt-interview-note"><Lightbulb size={22}/><p>Practice may include database questions, coding problems, project discussions, resume preparation and mock interviews. Actual hiring rounds vary by company.</p></div>
    </div></section>

    <section className="wd-section" id="pt-campus"><div className="wd-container pt-campus-grid">
      <div className="pt-campus-copy"><Eyebrow>CAMPUS PLACEMENT TRAINING</Eyebrow><h2>Prepare Before Your Campus Recruitment Drive</h2><p>Final-year students can improve aptitude, technical knowledge and speaking skills ahead of campus placements. Guided practice helps them understand common recruitment stages.</p>
        <a href="#enquire" className="wd-secondary">Ask About Campus Training <ArrowUpRight size={16}/></a></div>
      <article className="wd-career-box pt-campus-list"><h3>What You Can Practise</h3><div className="pt-campus-items">{campusActivities.map(item => <div className="wd-audience-row" key={item}><CheckCircle2 size={17}/><span><strong>{item}</strong></span></div>)}</div></article>
    </div></section>

    <section className="wd-section wd-section-dark" id="pt-audience"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>WHO CAN JOIN</Eyebrow><h2>Placement Preparation for Different Learners</h2><p>Training is open to students, graduates and job seekers. Start with the areas relevant to your experience and target role.</p>
        {audiences.map(([title, description]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
      </article>
      <article className="wd-career-box"><Eyebrow>BENEFITS OF PLACEMENT TRAINING</Eyebrow><h2>Build Confidence Through Consistent Practice</h2><p>Placement preparation helps students understand recruitment expectations and identify areas for improvement.</p>
        {[
          ['Job Skills', 'Learn skills relevant to different entry-level roles.'],
          ['Technical Knowledge', 'Strengthen fundamental IT concepts.'],
          ['Problem Solving', 'Improve logical thinking and coding practice.'],
          ['Communication', 'Practise expressing ideas clearly.'],
          ['Career Guidance', 'Explore suitable learning paths and job opportunities.'],
        ].map(([title, description]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
      </article>
    </div></section>

    <section className="wd-section" id="pt-choose"><div className="wd-container">
      <SectionHeading label="CHOOSING YOUR TRAINING" title="How to Evaluate a Placement Training Institute" description="Compare practical sessions, curriculum, trainer experience, interview support and student feedback before deciding where to learn." />
      <div className="pt-criteria-grid">{choiceCriteria.map(([title, description], index) => <article className="pt-criteria-card" key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
      <div className="pt-fee-note"><CalendarDays size={26}/><div><h3>Placement Training Fees &amp; Duration</h3><p>Fees and duration depend on the selected course and whether it covers aptitude, interviews, coding, full technical training or projects. Contact our team for up-to-date options.</p></div><a className="wd-secondary" href="#enquire">Enquire About Fees <ArrowRight size={16}/></a></div>
    </div></section>

    <section className="wd-section wd-section-dark" id="pt-faq"><div className="wd-container">
      <SectionHeading label="COMMON QUESTIONS" title="Placement Training — Frequently Asked Questions" description="Learn about placement preparation, who can join, useful skills, course selection, duration, fees and interviews." />
      <div className="wd-faq-grid">{faqs.map(([question, answer]) => <details className="wd-faq" key={question}><summary>{question}<ChevronDown size={17}/></summary><p>{answer}</p></details>)}</div>
    </div></section>

    <section className="wd-section wd-end-section" id="enquire"><div className="wd-container"><div className="wd-end-card">
      <div className="wd-end-copy"><Eyebrow>START YOUR PLACEMENT PREPARATION</Eyebrow><h2>Build Your Career Skills with XpertsEdge Technologies</h2><p>Prepare for your next opportunity with aptitude, coding, technical interview practice, communication training, resume guidance and placement preparation.</p>
        <div className="wd-end-bullets"><span><CheckCircle2 size={18}/> Aptitude, technical &amp; coding practice</span><span><CheckCircle2 size={18}/> Communication and mock interviews</span><span><CheckCircle2 size={18}/> Resume and career guidance</span></div>
        <span className="wd-location"><Globe2 size={16}/> Anna Nagar, Chennai · Ask about current training options</span>
        <p className="pt-disclaimer">Placement assistance and preparation are not guarantees of employment. Job outcomes depend on skills, interviews and hiring requirements.</p>
      </div>
      <PlacementLeadForm />
    </div></div></section>
  </main>
}
