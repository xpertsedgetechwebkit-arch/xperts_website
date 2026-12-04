'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness, Check, CheckCircle2,
  ChevronDown, Cloud, Code2, Database, FileCode2, Globe2,
  GraduationCap, Laptop, Layers3, Lightbulb, ListChecks, Monitor, Rocket,
  Server, ShieldCheck, TestTube2, Users,
} from 'lucide-react'
import { submitContactOrDemoLead } from '@/lib/leadSubmission'
import { filterEmail, filterName, filterPhone, formatPhoneWithCode } from '@/lib/formFilters'

type IconComponent = typeof Code2

const programs: { title: string; label: string; description: string; courses: string[]; icon: IconComponent; tone: string; tag: string }[] = [
  {
    title: 'Web Development', label: 'FRONTEND + BACKEND',
    description: 'Learn to build modern websites and web applications with frontend, backend, databases, APIs and full-stack development.',
    courses: ['Java Full Stack', 'MEAN Stack', 'MERN Stack', 'Next.js'],
    icon: Code2, tone: 'green', tag: 'DEVELOPMENT',
  },
  {
    title: 'Software Testing', label: 'QUALITY ENGINEERING',
    description: 'Understand how to test software, design test cases, report bugs and improve the quality of applications.',
    courses: ['Manual Testing', 'Selenium', 'Playwright', 'API Testing'],
    icon: TestTube2, tone: 'cyan', tag: 'QA & AUTOMATION',
  },
  {
    title: 'Cloud, DevOps & Programming', label: 'INFRASTRUCTURE + CODING',
    description: 'Develop skills in cloud platforms, deployment, DevOps practices, programming and problem solving.',
    courses: ['AWS', 'Microsoft Azure', 'DevOps', 'Data Structures & Algorithms'],
    icon: Cloud, tone: 'blue', tag: 'CLOUD & DEVOPS',
  },
  {
    title: 'IT Certification Training', label: 'PROFESSIONAL LEARNING',
    description: 'Prepare for professional certifications and strengthen your knowledge in cloud, testing and agile practices.',
    courses: ['AWS Certified', 'Azure Admin', 'ISTQB', 'Scrum / Agile'],
    icon: Award, tone: 'lime', tag: 'CERTIFICATION',
  },
]

const skillPaths: { title: string; subtitle: string; description: string; points: string[]; icon: IconComponent; tone: string }[] = [
  { title: 'Web Development', subtitle: 'Build modern web applications', description: 'Create responsive experiences and understand how frontends, servers, APIs and databases work together.',
    points: ['HTML', 'CSS', 'JavaScript', 'React', 'Angular', 'Java', 'Spring Boot', 'Node.js', 'MongoDB', 'Next.js', 'TypeScript'], icon: Monitor, tone: 'green' },
  { title: 'Software Testing', subtitle: 'Improve software quality', description: 'Learn how to find bugs, design test cases and assess application quality using practical testing tools.',
    points: ['Manual Testing', 'Test Case Design', 'Selenium', 'Playwright', 'API Testing', 'Automation Testing', 'Bug Reporting'], icon: ShieldCheck, tone: 'cyan' },
  { title: 'Cloud and DevOps', subtitle: 'Deploy and support systems', description: 'Learn cloud technologies, infrastructure fundamentals and modern application delivery workflows.',
    points: ['AWS', 'Microsoft Azure', 'Cloud Computing', 'DevOps', 'Deployment', 'Infrastructure concepts', 'Development workflows'], icon: Server, tone: 'blue' },
  { title: 'Programming & Problem Solving', subtitle: 'Strengthen coding fundamentals', description: 'Improve logical thinking, coding practice and skills useful for technical interviews.',
    points: ['Programming fundamentals', 'Data Structures', 'Algorithms', 'Logical thinking', 'Problem solving', 'Coding practice'], icon: Lightbulb, tone: 'lime' },
]

const benefits: { title: string; desc: string; icon: IconComponent }[] = [
  { title: 'Practical Learning', desc: 'Learn concepts and apply them through coding tasks and exercises.', icon: Laptop },
  { title: 'Modern Technologies', desc: 'Work with tools used in development, testing, cloud and DevOps.', icon: Layers3 },
  { title: 'Real-World Projects', desc: 'Understand how technology is used in practical applications.', icon: BriefcaseBusiness },
  { title: 'Interview Preparation', desc: 'Develop technical understanding and practise interview questions.', icon: GraduationCap },
  { title: 'Resume Guidance', desc: 'Get guidance on presenting your skills and projects on a resume.', icon: BookOpen },
  { title: 'Career Guidance', desc: 'Choose a path that fits your interests, skills and future goals.', icon: Users },
]

const process: { number: string; title: string; desc: string; icon: IconComponent }[] = [
  { number: '01', title: 'Learn', desc: 'Start with the basic concepts of your chosen technology.', icon: BookOpen },
  { number: '02', title: 'Practice', desc: 'Work on coding tasks and technical exercises.', icon: Code2 },
  { number: '03', title: 'Build', desc: 'Use your knowledge to create practical projects.', icon: Laptop },
  { number: '04', title: 'Test', desc: 'Review your work and improve your technical skills.', icon: ListChecks },
  { number: '05', title: 'Prepare', desc: 'Build your resume and portfolio.', icon: FileCode2 },
  { number: '06', title: 'Interview', desc: 'Practise technical questions and prepare for interviews.', icon: GraduationCap },
]

const projectAreas: { title: string; desc: string; icon: IconComponent; tag: string }[] = [
  { title: 'E-commerce & Business Apps', desc: 'Explore practical commerce flows and business application workflows.', icon: BriefcaseBusiness, tag: 'APPLICATIONS' },
  { title: 'Learning Platforms & Job Portals', desc: 'Understand user journeys, learner experiences and job-related workflows.', icon: GraduationCap, tag: 'PLATFORMS' },
  { title: 'Healthcare & Admin Dashboards', desc: 'Work with structured information, dashboards and service workflows.', icon: Monitor, tag: 'REAL-WORLD SYSTEMS' },
  { title: 'REST APIs & Full-Stack Apps', desc: 'Connect frontend interfaces, backend logic, services and data.', icon: Database, tag: 'WEB APPLICATIONS' },
  { title: 'Testing Projects', desc: 'Apply quality-checking concepts to realistic software scenarios.', icon: TestTube2, tag: 'QUALITY ASSURANCE' },
  { title: 'Cloud Deployment', desc: 'Learn how applications and infrastructure can be deployed.', icon: Cloud, tag: 'INFRASTRUCTURE' },
]

const learningGoals = [
  ['Build websites and web apps', 'Web Development'],
  ['Become a full-stack developer', 'Java Full Stack / MERN / MEAN'],
  ['Learn React development', 'MERN / Next.js'],
  ['Learn Angular development', 'MEAN Stack'],
  ['Learn Java development', 'Java Full Stack'],
  ['Become a software tester', 'Software Testing'],
  ['Learn automation testing', 'Selenium / Playwright'],
  ['Work with cloud platforms', 'AWS / Azure'],
  ['Learn infrastructure and deployment', 'DevOps'],
  ['Improve coding skills', 'DSA'],
  ['Prepare for certification', 'AWS / Azure / ISTQB'],
] as const

const audiences = [
  ['Students', 'Build technical skills while you complete your education.'],
  ['Fresh Graduates', 'Develop practical skills and prepare for entry-level IT roles.'],
  ['Beginners', 'Start with the basics and progress step by step.'],
  ['Working Professionals', 'Improve existing skills or learn a new technology.'],
  ['Career Switchers', 'Build skills for a different technical career path.'],
] as const

const careerRoles = [
  'Web Developer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
  'Java Developer', 'React Developer', 'Software Tester', 'QA Engineer',
  'Automation Tester', 'API Tester', 'Cloud Engineer', 'DevOps Engineer',
]

const faqs = [
  ['What is an IT training institute?', 'An IT training institute offers structured courses to develop technical skills in areas such as programming, web development, software testing, cloud computing and DevOps.'],
  ['Which IT training institute is best in Chennai?', 'The right institute depends on your goals, preferred course, trainers, practical training, projects, learning style and career guidance. Compare these factors before deciding.'],
  ['What IT courses are available in Chennai?', 'Common training areas include web and full-stack development, software testing, automation testing, cloud computing, DevOps, programming, DSA and professional certifications.'],
  ['Can beginners join IT training courses?', 'Yes. Beginners can start with courses that teach fundamentals before progressing to advanced concepts.'],
  ['Which IT course is best for a software development career?', 'Full-stack development is one option. Java Full Stack, MERN Stack, MEAN Stack and Next.js offer different learning paths.'],
  ['Is software testing a good career option?', 'Software testing may suit learners who enjoy finding defects, checking software quality and using testing tools.'],
  ['Can working professionals join IT training?', 'Yes. Working professionals can select a course based on their existing skills, career goals and learning needs.'],
  ['Do IT courses include practical projects?', 'Project work depends on the course. Selected XpertsEdge programs include practical learning and hands-on projects.'],
  ['Do you provide interview preparation?', 'Selected courses include interview preparation and career guidance. The exact support depends on the program.'],
  ['How do I choose the right IT course?', 'Start with your career goal. For application development, consider web development; for software quality, testing; for cloud and infrastructure, AWS, Azure or DevOps.'],
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="wd-eyebrow"><span className="wd-pulse-dot" />{children}</span>
}

function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="wd-section-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
}

function LeadForm({ course, onCourseChange }: { course: string; onCourseChange: (course: string) => void }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [mode, setMode] = useState('Classroom')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const leadId = useRef<string | null>(null)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting) return
    setMessage('')
    setSubmitting(true)
    try {
      leadId.current ||= crypto.randomUUID()
      const delivery = await submitContactOrDemoLead({
        name: name.trim(), email: email.trim(), phone: formatPhoneWithCode(phone),
        course,
        subject: `IT training course enquiry — ${course}`,
        message: `IT training institute course enquiry. Preferred area: ${course}. Preferred learning mode: ${mode}.`,
      }, 'registration', leadId.current)
      try {
        sessionStorage.setItem('xpertsedge_thank_you_v1', JSON.stringify({ source: 'registration', notice: delivery.notice, createdAt: Date.now() }))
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
    <h3>Talk to a Course Advisor</h3>
    <p>Tell us your preferred IT training path. Our team will help you explore the details.</p>
    <label htmlFor="it-name">Full name</label>
    <input id="it-name" name="name" autoComplete="name" required minLength={2} maxLength={150} type="text" placeholder="Enter your full name" value={name} onChange={e => setName(filterName(e.target.value))} />
    <label htmlFor="it-email">Email address</label>
    <input id="it-email" name="email" autoComplete="email" required maxLength={254} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(filterEmail(e.target.value))} />
    <label htmlFor="it-phone">Mobile number</label>
    <div className="wd-phone-field"><span>+91</span><input id="it-phone" name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" required pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" maxLength={10} placeholder="9876543210" value={phone} onChange={e => setPhone(filterPhone(e.target.value))} /></div>
    <label htmlFor="it-course">Preferred training area</label>
    <select id="it-course" name="course" required value={course} onChange={e => onCourseChange(e.target.value)}>
      <option value="">Select a training area</option>
      {programs.map(p => <option value={p.title} key={p.title}>{p.title}</option>)}
      <option value="Not sure — need guidance">Not sure — need guidance</option>
    </select>
    <fieldset className="wd-mode"><legend>Preferred learning mode</legend>
      <label><input type="radio" name="it-mode" checked={mode === 'Classroom'} onChange={() => setMode('Classroom')}/> Classroom</label>
      <label><input type="radio" name="it-mode" checked={mode === 'Online'} onChange={() => setMode('Online')}/> Online</label>
    </fieldset>
    {message && <p className="wd-form-message" role="status" aria-live="polite">{message}</p>}
    <button className="wd-primary wd-form-button" type="submit" disabled={submitting}>{submitting ? 'Submitting securely…' : 'Request Course Details'} <ArrowRight size={17}/></button>
    <small>Existing XpertsEdge lead-submission and OTP verification are reused. The enquiry will be saved only when the configured backend is available.</small>
  </form>
}

export default function ITTrainingLanding() {
  const [selectedCourse, setSelectedCourse] = useState('')
  // Consistent with the existing dedicated Web Development course page:
  // prevent the site's automatic popup from interrupting the inline form.
  useEffect(() => {
    try { sessionStorage.setItem('reg_popup_seen', '1') } catch { /* Storage may be blocked. */ }
  }, [])

  return <main className="wd-page itp-page">
    <section className="wd-hero wd-grid-pattern">
      <div className="wd-orb wd-orb-one" aria-hidden="true"/><div className="wd-orb wd-orb-two" aria-hidden="true"/>
      <div className="wd-container wd-hero-grid">
        <div className="wd-hero-content">
          <Eyebrow>CAREER-FOCUSED IT TRAINING · CHENNAI</Eyebrow>
          <div className="wd-breadcrumb"><span>Training Services</span><span>/</span><span>IT Training Institute in Chennai</span></div>
          <h1>IT Training Institute<br/><span>in Chennai</span></h1>
          <p className="wd-hero-lead">Build practical IT skills with career-focused training at XpertsEdge Technologies.</p>
          <p className="wd-hero-copy">Explore web development, software testing, cloud, DevOps, programming and certification training. Work on practical projects and prepare for technical interviews.</p>
          <div className="wd-hero-actions">
            <a className="wd-primary" href="#it-programs">Explore IT Courses <ArrowRight size={18}/></a>
            <a className="wd-secondary" href="#course-advice">Talk to a Course Advisor <ArrowUpRight size={17}/></a>
          </div>
          <div className="wd-hero-metrics"><span><CheckCircle2 size={16}/> Practical Training</span><span><Code2 size={16}/> Real-World Projects</span><span><GraduationCap size={16}/> Interview Preparation</span></div>
        </div>
        <div className="wd-hero-visual" aria-label="Illustrative IT training developer workspace">
          <div className="wd-terminal-top"><span><i/><i/><i/></span><b>it-training / learning-workspace</b><span>● LIVE</span></div>
          <div className="wd-terminal-tabs" aria-hidden="true"><span><FileCode2 size={14}/> learning-path.ts</span><small>training / career / skills</small></div>
          <div className="wd-terminal-body">
            <div className="wd-code-line"><span>01</span><code><em>const</em> learningPaths = [</code></div>
            <div className="wd-code-line"><span>02</span><code>&nbsp; <strong>&apos;Web Development&apos;</strong>,</code></div>
            <div className="wd-code-line"><span>03</span><code>&nbsp; <strong>&apos;Software Testing&apos;</strong>,</code></div>
            <div className="wd-code-line"><span>04</span><code>&nbsp; <strong>&apos;Cloud & DevOps&apos;</strong>,</code></div>
            <div className="wd-code-line"><span>05</span><code>&nbsp; <strong>&apos;IT Certifications&apos;</strong></code></div>
            <div className="wd-code-line"><span>06</span><code>];</code></div>
            <div className="wd-code-line"><span>07</span><code>&nbsp;</code></div>
            <div className="wd-code-line"><span>08</span><code><em>async function</em> <b>buildSkills</b>() &#123;</code></div>
            <div className="wd-code-line"><span>09</span><code>&nbsp; <em>return await</em> learn.<b>practice</b>();</code></div>
            <div className="wd-code-line"><span>10</span><code>&#125;</code></div>
            <div className="wd-code-line"><span>11</span><code><span className="wd-terminal-cursor">▋</span></code></div>
          </div>
          <div className="wd-terminal-bottom"><span><span className="wd-live-dot"/> PRACTICAL IT TRAINING</span><span>Learn · Build · Prepare</span></div>
          <div className="wd-terminal-floating"><Rocket size={22}/><span><strong>Learn. Practice. Grow.</strong><small>Skills for real-world opportunities</small></span></div>
        </div>
      </div>
    </section>

    <section className="wd-strip"><div className="wd-container">
      <div className="wd-strip-head"><Eyebrow>YOUR IT JOURNEY</Eyebrow><h2>Build Your Future in IT</h2><p>Go beyond classroom theory. Learn practical skills used in projects and choose a learning path based on your interests and career plans.</p></div>
      <div className="wd-strip-grid">
        {[
          ['Practical Training', Code2, 'Hands-on technical learning'],
          ['Real-World Projects', Laptop, 'Apply your knowledge'],
          ['Career Guidance', Users, 'Find a suitable learning path'],
          ['Interview Preparation', GraduationCap, 'Develop job-ready confidence'],
        ].map(([title, Icon, desc]) => {
          const Glyph = Icon as IconComponent
          return <div className="wd-strip-card" key={title as string}><Glyph size={21}/><strong>{title as string}</strong><small>{desc as string}</small></div>
        })}
      </div>
      <p className="wd-strip-foot">For students, fresh graduates, beginners, working professionals and career switchers.</p>
    </div></section>

    <section className="wd-section" id="it-programs"><div className="wd-container">
      <SectionHeading label="EXPLORE IT TRAINING PROGRAMS" title="Choose Your IT Learning Path" description="Explore four main training areas and choose a path based on the career you want to build."/>
      <div className="wd-course-grid">
        {programs.map((p, i) => { const Icon = p.icon; return <article className={`wd-course-card wd-tone-${p.tone} ${i === 0 ? 'wd-featured' : ''}`} key={p.title}>
          <div className="wd-course-head"><div className="wd-course-icon"><Icon size={22}/></div><span>{p.tag}</span></div>
          <h3>{p.title}</h3><div className="wd-stack">{p.label}</div><p>{p.description}</p>
          <div className="itp-card-divider">COURSES &amp; LEARNING AREAS</div>
          <ul>{p.courses.map(course => <li key={course}><Check size={14}/>{course}</li>)}</ul>
          <div className="wd-course-actions"><a href="#course-advice" className="wd-primary" onClick={() => setSelectedCourse(p.title)}>Explore this Program <ArrowRight size={16}/></a></div>
        </article> })}
      </div>
      <p className="itp-program-note">Program buttons lead to course enquiries on this page. Separate course-page links can be connected later.</p>
    </div></section>

    <section className="wd-section wd-section-dark" id="it-skills"><div className="wd-container">
      <SectionHeading label="TECHNOLOGIES & SKILLS" title="What Can You Learn at Our IT Training Institute?" description="Explore different areas of technology, from web apps and quality engineering to cloud infrastructure and programming."/>
      <div className="wd-pillar-grid">{skillPaths.map(p => { const Icon = p.icon; return <article key={p.title} className={`wd-pillar-card wd-tone-${p.tone}`}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={21}/></div><span>CORE SKILLS</span></div>
        <h3>{p.title}</h3><strong>{p.subtitle}</strong><p>{p.description}</p>
        <ul className="itp-skills-list">{p.points.map(t => <li key={t}><CheckCircle2 size={14}/>{t}</li>)}</ul>
        <div className="wd-progress"><span/></div>
      </article>})}</div>
    </div></section>

    <section className="wd-section" id="why-xpertsedge"><div className="wd-container">
      <SectionHeading label="WHY XPERTSEDGE" title="Why Choose XpertsEdge Technologies?" description="Our approach combines practical learning, current technologies, hands-on projects and career-focused guidance."/>
      <div className="wd-benefits-grid">{benefits.map(b => { const Icon = b.icon; return <article className="wd-benefit" key={b.title}><Icon size={22}/><h3>{b.title}</h3><p>{b.desc}</p></article>})}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="learning-process"><div className="wd-container">
      <SectionHeading label="HOW WE TEACH" title="Learn Through a Practical Training Approach" description="A clear process to help you move from technical concepts to practice, projects and interview preparation."/>
      <div className="wd-steps-grid">{process.map(s => {const Icon = s.icon; return <article className="wd-step-card" key={s.number}><span>{s.number} / 06</span><Icon size={23}/><h3>{s.title}</h3><p>{s.desc}</p></article>})}</div>
    </div></section>

    <section className="wd-section" id="real-world-projects"><div className="wd-container">
      <SectionHeading label="PROJECT-BASED LEARNING" title="Build Real-World Projects" description="Project opportunities vary by course. Practise applying your skills to real-world systems and create portfolio examples."/>
      <div className="wd-project-grid">{projectAreas.map(p => {const Icon=p.icon;return <article key={p.title} className="wd-project-card"><div className="wd-project-top"><Icon size={19}/><small>{p.tag}</small></div><h3>{p.title}</h3><p>{p.desc}</p><span><CheckCircle2 size={14}/> Practical project experience</span></article>})}</div>
      <p className="wd-compare-note">Depending on the program, projects may include e-commerce, business applications, learning platforms, healthcare, job portals, admin dashboards, REST APIs, testing and cloud deployment.</p>
    </div></section>

    <section className="wd-section wd-section-dark" id="choose-course"><div className="wd-container">
      <SectionHeading label="FIND YOUR DIRECTION" title="Which IT Course Should You Choose?" description="Compare your career goals with a suitable training path. If you're not sure, speak to a course advisor."/>
      <div className="wd-table-wrap" role="region" tabIndex={0} aria-label="Career goals and recommended IT training"><table className="itp-goals-table">
        <thead><tr><th>YOUR GOAL</th><th>RECOMMENDED TRAINING</th></tr></thead>
        <tbody>{learningGoals.map(([goal, program]) => <tr key={goal}><td><strong>{goal}</strong></td><td>{program}</td></tr>)}</tbody>
      </table></div>
      <div className="itp-center-action"><a href="#course-advice" className="wd-secondary" onClick={() => setSelectedCourse('Not sure — need guidance')}>Need help choosing? Talk to an advisor <ArrowRight size={16}/></a></div>
    </div></section>

    <section className="wd-section" id="career-opportunities"><div className="wd-container wd-dual-grid">
      <div className="wd-career-box"><Eyebrow>WHO CAN JOIN</Eyebrow><h2>Who Can Join Our IT Training Courses?</h2><p>These courses are suitable for different starting points. You do not need to learn every technology at once.</p>
        {audiences.map(([title,desc]) => <div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{desc}</small></span></div>)}
      </div>
      <div className="wd-career-box"><Eyebrow>CAREER OPPORTUNITIES</Eyebrow><h2>Career Paths After IT Training</h2><p>Based on your skills, projects and interviews, you can explore roles in development, testing, cloud or DevOps.</p>
        <div className="wd-role-tags">{careerRoles.map(role => <span key={role}><Check size={13}/>{role}</span>)}</div>
        <small>Career results depend on technical skills, project experience, interview performance and other factors. Training does not guarantee a job.</small>
      </div>
    </div></section>

    <section className="wd-section wd-section-dark"><div className="wd-container itp-location-section">
      <div><Eyebrow>LEARN IN CHENNAI</Eyebrow><h2>Why Learn IT Skills in Chennai?</h2><p>Chennai has a strong technology and software ecosystem. Building practical skills, project experience and interview preparation can help you approach opportunities with stronger foundations.</p></div>
      <div className="itp-location-points">{['Practical training', 'Project experience', 'Current technologies', 'Technical guidance', 'Interview preparation', 'Career support'].map(point => <span key={point}><CheckCircle2 size={17}/>{point}</span>)}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="it-faq"><div className="wd-container">
      <SectionHeading label="FREQUENTLY ASKED QUESTIONS" title="Your IT Training Questions Answered" description="Find straightforward answers about courses, project work, interview support and choosing the right path."/>
      <div className="wd-faq-grid">{faqs.map(([question,answer]) => <details className="wd-faq" key={question}><summary>{question}<ChevronDown size={17}/></summary><p>{answer}</p></details>)}</div>
    </div></section>

    <section className="wd-section wd-end-section" id="course-advice"><div className="wd-container"><div className="wd-end-card">
      <div className="wd-end-copy"><Eyebrow>YOUR IT JOURNEY STARTS HERE</Eyebrow><h2>Start Your IT Learning Journey with XpertsEdge Technologies</h2>
        <p>Find a learning path based on your career goals. Learn modern technologies, practise through projects and prepare for your next technical step.</p>
        <div className="wd-end-bullets"><span><CheckCircle2 size={18}/> Explore development, testing, cloud and certifications</span><span><CheckCircle2 size={18}/> Apply skills through practical learning</span><span><CheckCircle2 size={18}/> Build a portfolio and prepare for interviews</span></div>
        <span className="wd-location"><Globe2 size={16}/> Anna Nagar, Chennai · Online and classroom course enquiries</span>
      </div>
      <LeadForm course={selectedCourse} onCourseChange={setSelectedCourse}/>
    </div></div></section>
  </main>
}
