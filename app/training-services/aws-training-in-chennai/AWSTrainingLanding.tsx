'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, CalendarDays, Check,
  CheckCircle2, ChevronDown, Cloud, CloudCog, CloudUpload, Code2, Database,
  FileCode2, Globe2, GraduationCap, HardDrive, Layers3, Laptop,
  LockKeyhole, MonitorCog, Network, Rocket, Server,
  Settings2, ShieldCheck, Laptop2,
} from 'lucide-react'
import { submitContactOrDemoLead } from '@/lib/leadSubmission'
import { filterEmail, filterName, filterPhone, formatPhoneWithCode } from '@/lib/formFilters'

const benefits = [
  { title: 'Expert Guidance', description: 'Learn AWS concepts with support from experienced technical trainers.', icon: GraduationCap },
  { title: 'Simple Learning', description: 'Begin with cloud fundamentals and progress step by step.', icon: BookOpen },
  { title: 'Hands-On Practice', description: 'Work directly with AWS tools, cloud resources and practical tasks.', icon: Laptop },
  { title: 'Real-Time Projects', description: 'Understand cloud services through guided project-based training.', icon: Rocket },
  { title: 'Certification Support', description: 'Get guidance on AWS certification preparation and exam paths.', icon: ShieldCheck },
  { title: 'Placement Assistance', description: 'Receive resume, interview and job-search guidance.', icon: BriefcaseBusiness },
  { title: 'Flexible Batches', description: 'Ask about available weekday, weekend and learning-mode options.', icon: CalendarDays },
] as const

const cloudFeatures = [
  { icon: Server, title: 'Compute', caption: 'Run applications and cloud servers using services such as Amazon EC2.' },
  { icon: HardDrive, title: 'Storage', caption: 'Store and manage files in the cloud using Amazon S3 and related services.' },
  { icon: Network, title: 'Networking', caption: 'Connect and protect cloud resources with VPC, subnets and routing.' },
  { icon: Database, title: 'Databases', caption: 'Learn managed database concepts with Amazon RDS and DynamoDB.' },
] as const

const reasons = [
  'Many companies rely on cloud services for their applications and business systems.',
  'AWS skills are useful across IT infrastructure, software and DevOps roles.',
  'Learn how servers, databases, storage and networking work together.',
  'Build foundational knowledge for AWS certification exams.',
  'Explore cloud support, administration, engineering and DevOps career paths.',
] as const

const syllabus = [
  {
    number: '01', title: 'Cloud Computing Basics', icon: Cloud, tone: 'green',
    description: 'Understand cloud concepts and why businesses use cloud platforms.',
    items: ['What is cloud computing?', 'Types of cloud services', 'Public, private and hybrid clouds', 'Introduction to AWS', 'Benefits of cloud computing'],
  },
  {
    number: '02', title: 'AWS Fundamentals', icon: Globe2, tone: 'cyan',
    description: 'Get comfortable with the AWS Console, global infrastructure and access controls.',
    items: ['AWS Management Console', 'AWS Global Infrastructure', 'Regions and Availability Zones', 'Identity and Access Management (IAM)', 'AWS pricing and billing'],
  },
  {
    number: '03', title: 'AWS Compute Services', icon: Server, tone: 'lime',
    description: 'Learn how to provision and manage compute resources for applications.',
    items: ['Amazon EC2 introduction', 'Creating and managing servers', 'EC2 instance types', 'Security groups', 'AWS Lambda basics', 'Auto Scaling and Load Balancing'],
  },
  {
    number: '04', title: 'AWS Storage Services', icon: HardDrive, tone: 'green',
    description: 'Explore cloud storage, file systems and backup options.',
    items: ['Amazon S3', 'Creating and managing S3 buckets', 'S3 storage classes', 'Amazon EBS', 'Amazon EFS', 'Data backup'],
  },
  {
    number: '05', title: 'AWS Networking', icon: Network, tone: 'cyan',
    description: 'Connect cloud resources using virtual networks, routing and security boundaries.',
    items: ['Amazon VPC', 'Subnets and route tables', 'Internet Gateway', 'NAT Gateway', 'Security Groups', 'Network Access Control Lists', 'Amazon Route 53'],
  },
  {
    number: '06', title: 'AWS Database Services', icon: Database, tone: 'lime',
    description: 'Understand how to set up and manage data services in AWS.',
    items: ['Amazon RDS', 'Amazon DynamoDB', 'Database setup', 'Data backup and management'],
  },
  {
    number: '07', title: 'AWS Security and Monitoring', icon: LockKeyhole, tone: 'green',
    description: 'Learn the foundations of access management, monitoring and audit trails.',
    items: ['IAM users and roles', 'IAM policies', 'AWS CloudTrail', 'Amazon CloudWatch', 'Basic cloud security', 'Resource monitoring'],
  },
  {
    number: '08', title: 'AWS Projects and Deployment', icon: CloudUpload, tone: 'cyan',
    description: 'Apply your knowledge through cloud deployment and infrastructure tasks.',
    items: ['Hosting websites on Amazon S3', 'Creating servers using EC2', 'Setting up cloud networks', 'Working with AWS databases', 'Deploying applications on AWS'],
  },
] as const

const practicals = [
  { icon: Server, title: 'EC2 Server Lab', category: 'COMPUTE', description: 'Create and manage an Amazon EC2 instance and explore server access.' },
  { icon: CloudUpload, title: 'S3 Storage Lab', category: 'STORAGE', description: 'Create a bucket, upload files and explore S3 storage options.' },
  { icon: LockKeyhole, title: 'IAM Access Lab', category: 'SECURITY', description: 'Create IAM users and explore permissions and access rules.' },
  { icon: Network, title: 'VPC Network Lab', category: 'NETWORKING', description: 'Set up a basic cloud network with subnets and routing.' },
  { icon: Database, title: 'Amazon RDS Lab', category: 'DATABASE', description: 'Explore managed database setup and connection concepts.' },
  { icon: MonitorCog, title: 'CloudWatch Lab', category: 'MONITORING', description: 'View resource metrics and learn how cloud monitoring works.' },
  { icon: Globe2, title: 'Website Hosting', category: 'DEPLOYMENT', description: 'Practise hosting a website using supported AWS services.' },
] as const

const certifications = [
  { tag: 'FOUNDATIONAL', title: 'AWS Certified Cloud Practitioner', description: 'An entry point covering cloud concepts, AWS services, pricing and security.', icon: Cloud },
  { tag: 'ASSOCIATE', title: 'AWS Certified Solutions Architect – Associate', description: 'Focuses on designing cloud systems and understanding AWS architecture.', icon: Layers3 },
  { tag: 'ASSOCIATE', title: 'AWS Certified Developer – Associate', description: 'Focuses on developing and maintaining applications using AWS services.', icon: Code2 },
  { tag: 'ASSOCIATE', title: 'AWS Certified CloudOps Engineer – Associate', description: 'Focuses on cloud operations, monitoring and system maintenance.', icon: Settings2 },
] as const

const audience = [
  ['Freshers', 'Start learning cloud concepts and prepare for entry-level IT opportunities.'],
  ['College Students', 'Build hands-on cloud skills alongside your studies.'],
  ['Graduates', 'Gain AWS knowledge to expand your technical skillset.'],
  ['Working Professionals', 'Add cloud concepts and services to your current experience.'],
  ['System Administrators', 'Explore managing cloud servers and infrastructure.'],
  ['Software Developers', 'Learn how to host and run applications in AWS.'],
  ['DevOps Learners', 'Understand the cloud services commonly used in DevOps workflows.'],
] as const

const placement = [
  ['Resume Guidance', 'Learn to present cloud projects and technical skills in your resume.'],
  ['AWS Interview Preparation', 'Practise topics and questions used in AWS interviews.'],
  ['Technical Questions', 'Review common cloud services and scenarios.'],
  ['Mock Interview Support', 'Ask about available mock interview guidance.'],
  ['Job Search Guidance', 'Learn how to approach suitable AWS and cloud roles.'],
  ['Job Updates', 'Enquire about updates on relevant openings.'],
] as const

const roles = [
  'AWS Cloud Engineer', 'Cloud Support Associate', 'AWS Solutions Architect',
  'Cloud Administrator', 'DevOps Engineer', 'Cloud Infrastructure Engineer', 'AWS Developer',
] as const

const courseDetails = [
  ['Course Name', 'AWS Training'],
  ['Institute', 'XpertsEdge Technologies'],
  ['Location', 'Chennai'],
  ['Course Level', 'Beginner to Advanced'],
  ['Training Mode', 'Online and Classroom'],
  ['Practical Training', 'Yes'],
  ['Projects', 'Hands-On AWS Projects'],
  ['Certification Support', 'Yes'],
  ['Placement Assistance', 'Available'],
  ['Batch Options', 'Weekday and Weekend (subject to availability)'],
] as const

const faqs = [
  ['Which is the best AWS training institute in Chennai?', 'Look for a clear syllabus, hands-on classes, real-time projects and placement support. XpertsEdge Technologies focuses on practical learning and guidance.'],
  ['Is AWS suitable for beginners and freshers?', 'Yes. Beginners can start with cloud fundamentals before learning services such as EC2, S3, IAM and VPC.'],
  ['How long does it take to complete AWS training?', 'Course duration depends on the syllabus and class schedule. Contact our team for current batch timelines.'],
  ['What topics are covered in an AWS course?', 'Cloud basics, EC2, S3, IAM, VPC, RDS, Lambda, security, monitoring and AWS deployment are covered.'],
  ['Does AWS training in Chennai include placement assistance?', 'XpertsEdge Technologies offers resume guidance, interview preparation and job-search support. Placement is not guaranteed.'],
  ['Which AWS certification should beginners choose?', 'AWS Certified Cloud Practitioner is a common starting point. Solutions Architect – Associate is another option after building foundational knowledge.'],
  ['What is the salary of an AWS Cloud Engineer in Chennai?', 'Salary depends on your skills, experience, employer and job role. Freshers may begin with junior cloud or support roles.'],
  ['How can I become an AWS Cloud Engineer?', 'Start with cloud fundamentals, practise AWS services, build projects and prepare for relevant interviews or certification exams.'],
  ['Can non-IT students learn AWS?', 'Yes. Begin with basic computing and networking concepts before progressing through AWS services.'],
  ['Does XpertsEdge Technologies offer weekend AWS classes?', 'Weekday and weekend batches may be available depending on the training schedule. Contact our team for the latest timings.'],
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="wd-eyebrow"><span className="wd-pulse-dot" />{children}</span>
}

function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="wd-section-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
}

function AWSLeadForm() {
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
        course: 'AWS Training',
        subject: 'AWS Training course enquiry',
        message: `AWS course enquiry. Preferred learning mode: ${mode}. Requesting latest fees, duration, available batches, practical labs, certification and placement assistance details.`,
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
    <h3>Talk to Our AWS Course Advisor</h3>
    <p>Ask about upcoming batches, course fees, practical training and available certification support.</p>
    <label htmlFor="aws-name">Full name</label>
    <input id="aws-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={150}
      value={name} onChange={e => setName(filterName(e.target.value))} placeholder="Enter your full name" />
    <label htmlFor="aws-email">Email address</label>
    <input id="aws-email" name="email" type="email" autoComplete="email" required maxLength={254}
      value={email} onChange={e => setEmail(filterEmail(e.target.value))} placeholder="you@example.com" />
    <label htmlFor="aws-phone">Mobile number</label>
    <div className="wd-phone-field"><span>+91</span><input id="aws-phone" name="phone" type="tel" autoComplete="tel-national"
      required inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number"
      maxLength={10} value={phone} onChange={e => setPhone(filterPhone(e.target.value))} placeholder="9876543210" /></div>
    <fieldset className="wd-mode"><legend>Preferred learning mode</legend>
      <label><input type="radio" name="aws-mode" checked={mode === 'Classroom'} onChange={() => setMode('Classroom')} /> Classroom</label>
      <label><input type="radio" name="aws-mode" checked={mode === 'Online'} onChange={() => setMode('Online')} /> Online</label>
    </fieldset>
    {message && <p className="wd-form-message" role="status" aria-live="polite">{message}</p>}
    <button className="wd-primary wd-form-button" type="submit" disabled={submitting}>
      {submitting ? 'Submitting securely…' : 'Request AWS Course Details'} <ArrowRight size={17}/>
    </button>
    <small>We will contact you about XpertsEdge training. The existing OTP verification flow is used if enabled.</small>
  </form>
}

export default function AWSTrainingLanding() {
  // Match the previously delivered dedicated pages: do not show the global
  // timed registration popup over this page's built-in lead form.
  useEffect(() => {
    try { sessionStorage.setItem('reg_popup_seen', '1') } catch { /* Browser storage may be unavailable. */ }
  }, [])

  return <main className="wd-page aws-page">
    <section className="wd-hero wd-grid-pattern">
      <div className="wd-orb wd-orb-one" aria-hidden="true"/><div className="wd-orb wd-orb-two" aria-hidden="true"/>
      <div className="wd-container wd-hero-grid">
        <div className="wd-hero-content">
          <Eyebrow>CLOUD COMPUTING · PRACTICAL AWS LABS · CHENNAI</Eyebrow>
          <nav className="wd-breadcrumb" aria-label="Breadcrumb"><span>Training Services</span><span>/</span><span>AWS Training</span></nav>
          <h1>AWS Training<br/><span>in Chennai</span></h1>
          <p className="wd-hero-lead">Learn Amazon Web Services from the basics with practical labs, cloud projects and career-focused guidance.</p>
          <p className="wd-hero-copy">Understand EC2, S3, IAM, VPC, RDS, Lambda and more. Build the skills to manage cloud servers, store files, configure networks and deploy applications.</p>
          <div className="wd-hero-actions">
            <a href="#aws-syllabus" className="wd-primary">Explore AWS Syllabus <ArrowRight size={18}/></a>
            <a href="#enquire" className="wd-secondary">Talk to a Course Advisor <ArrowUpRight size={17}/></a>
          </div>
          <div className="wd-hero-metrics">
            <span><CheckCircle2 size={16}/> Beginner Friendly</span>
            <span><CloudCog size={16}/> Hands-On AWS Labs</span>
            <span><ShieldCheck size={16}/> Certification Guidance</span>
          </div>
        </div>
        <div className="wd-hero-visual" aria-label="Illustrative AWS training terminal, not a live AWS console">
          <div className="wd-terminal-top"><span><i/><i/><i/></span><b>cloud-labs / aws-workspace</b><span>● DEMO</span></div>
          <div className="wd-terminal-tabs" aria-hidden="true"><span><FileCode2 size={14}/> cloud-lab.sh</span><small>AWS · training</small></div>
          <div className="wd-terminal-body" aria-hidden="true">
            <div className="wd-code-line"><span>01</span><code><em>#</em> AWS training lab</code></div>
            <div className="wd-code-line"><span>02</span><code><b>aws</b> sts get-caller-identity</code></div>
            <div className="wd-code-line"><span>03</span><code>&nbsp;</code></div>
            <div className="wd-code-line"><span>04</span><code><b>aws</b> ec2 describe-instances</code></div>
            <div className="wd-code-line"><span>05</span><code><em>#</em> Explore compute resources</code></div>
            <div className="wd-code-line"><span>06</span><code>&nbsp;</code></div>
            <div className="wd-code-line"><span>07</span><code><b>aws</b> s3 ls</code></div>
            <div className="wd-code-line"><span>08</span><code><em>#</em> Explore cloud storage</code></div>
            <div className="wd-code-line"><span>09</span><code>&nbsp;</code></div>
            <div className="wd-code-line"><span>10</span><code><em>#</em> Learn. Practise. Deploy.</code></div>
            <div className="wd-code-line"><span>11</span><code><span className="wd-terminal-cursor">▋</span></code></div>
          </div>
          <div className="wd-terminal-bottom"><span><span className="wd-live-dot"/> CLOUD LAB WORKSPACE</span><span>EC2 · S3 · VPC · IAM</span></div>
          <div className="wd-terminal-floating"><CloudUpload size={22}/><span><strong>Build skills in the cloud.</strong><small>From first login to deployment.</small></span></div>
        </div>
      </div>
    </section>

    <section className="wd-strip" id="what-is-aws"><div className="wd-container">
      <div className="wd-strip-head"><Eyebrow>UNDERSTAND THE CLOUD</Eyebrow><h2>What Is AWS and Why Learn It?</h2>
        <p>Amazon Web Services is a cloud platform. Businesses use cloud services to host websites, run applications, store files and manage data without owning all the physical infrastructure.</p></div>
      <div className="wd-strip-grid aws-feature-grid">
        {cloudFeatures.map(f=>{const Icon=f.icon;return <article className="wd-strip-card aws-feature-card" key={f.title}>
          <Icon size={22}/><strong>{f.title}</strong><small>{f.caption}</small>
        </article>})}
      </div>
      <div className="aws-reason-panel"><div><Cloud size={25}/><strong>Why AWS skills matter</strong></div><ul>{reasons.map(reason=><li key={reason}><CheckCircle2 size={15}/>{reason}</li>)}</ul></div>
    </div></section>

    <section className="wd-section" id="why-aws"><div className="wd-container">
      <SectionHeading label="WHY XPERTSEDGE" title="Why Choose XpertsEdge for AWS Training?" description="Learn cloud computing through straightforward explanations, practical demonstrations, guided labs and career preparation."/>
      <div className="wd-benefits-grid">{benefits.map(b=>{const Icon=b.icon;return <article className="wd-benefit" key={b.title}><Icon size={23}/><h3>{b.title}</h3><p>{b.description}</p></article>})}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="aws-syllabus"><div className="wd-container">
      <SectionHeading label="COMPLETE LEARNING PATH" title="AWS Course Syllabus" description="From cloud fundamentals to networking, storage, databases, security and deploying applications: eight structured modules."/>
      <div className="wd-pillar-grid aws-syllabus-grid">{syllabus.map(s=>{const Icon=s.icon;return <article className={`wd-pillar-card wd-tone-${s.tone}`} key={s.number}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={22}/></div><span>MODULE {s.number}</span></div>
        <h3>{s.title}</h3><p>{s.description}</p>
        <ul>{s.items.map(item=><li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
      </article>})}</div>
    </div></section>

    <section className="wd-section" id="aws-practical"><div className="wd-container">
      <SectionHeading label="HANDS-ON TRAINING" title="Learn AWS by Doing" description="Work through cloud labs covering servers, storage, permissions, networking, databases, monitoring and website hosting."/>
      <div className="wd-project-grid aws-practical-grid">{practicals.map(p=>{const Icon=p.icon;return <article className="wd-project-card" key={p.title}>
        <div className="wd-project-top"><Icon size={21}/><small>{p.category}</small></div><h3>{p.title}</h3><p>{p.description}</p><span><CheckCircle2 size={14}/> Guided practical training</span>
      </article>})}</div>
    </div></section>

    <section className="wd-section wd-section-dark" id="aws-certifications"><div className="wd-container">
      <SectionHeading label="CLOUD CREDENTIALS" title="AWS Certification Training Paths" description="Understand the foundations and explore certifications that relate to cloud concepts, architecture, development and operations."/>
      <div className="wd-pillar-grid aws-cert-grid">{certifications.map(c=>{const Icon=c.icon;return <article className="wd-pillar-card" key={c.title}>
        <div className="wd-pillar-top"><div className="wd-course-icon"><Icon size={22}/></div><span>{c.tag}</span></div>
        <h3>{c.title}</h3><p>{c.description}</p>
      </article>})}</div>
      <p className="aws-note"><ShieldCheck size={17}/> Certification exams have separate fees. Completing a training course does not automatically grant an AWS certification.</p>
    </div></section>

    <section className="wd-section" id="aws-audience"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>WHO CAN JOIN</Eyebrow><h2>AWS Training for Different Learners</h2>
        <p>Start with the basics: prior AWS knowledge is not required. Basic computer skills and an interest in technology are enough to begin.</p>
        {audience.map(([title,description])=><div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
      </article>
      <article className="wd-career-box"><Eyebrow>LEARNING OPTIONS</Eyebrow><h2>Online & Classroom Training in Chennai</h2>
        <p>Choose the learning mode that fits your schedule, subject to current batch availability.</p>
        <div className="aws-learning-option"><Laptop2 size={27}/><div><h3>Classroom Training</h3><p>Trainer-led classes, practical sessions, direct guidance and opportunities to ask questions.</p></div></div>
        <div className="aws-learning-option"><MonitorCog size={27}/><div><h3>Online Training</h3><p>Attend live classes from home, practise cloud concepts and receive trainer guidance.</p></div></div>
        <div className="aws-learning-option"><CalendarDays size={27}/><div><h3>Flexible Batch Enquiries</h3><p>Ask about weekday or weekend options and the latest class timings.</p></div></div>
        <a href="#enquire" className="wd-primary wd-full">Enquire About AWS Batches <ArrowRight size={16}/></a>
      </article>
    </div></section>

    <section className="wd-section wd-section-dark" id="aws-career"><div className="wd-container wd-dual-grid">
      <article className="wd-career-box"><Eyebrow>PLACEMENT ASSISTANCE</Eyebrow><h2>Interview & Career Preparation</h2>
        <p>Build your understanding of AWS and prepare for technical job applications with available support from the training team.</p>
        {placement.map(([title,description])=><div className="wd-audience-row" key={title}><CheckCircle2 size={17}/><span><strong>{title}</strong><small>{description}</small></span></div>)}
        <small>Placement assistance supports job preparation but does not guarantee employment.</small>
      </article>
      <article className="wd-career-box"><Eyebrow>AWS CAREER PATHS</Eyebrow><h2>Career Opportunities After AWS Training</h2>
        <p>Build hands-on knowledge and explore suitable entry-level or experienced cloud roles based on your skills.</p>
        <div className="wd-role-tags">{roles.map(role=><span key={role}><Check size={13}/>{role}</span>)}</div>
        <div className="aws-salary-note"><BriefcaseBusiness size={24}/><div><h3>What Is an AWS Cloud Engineer Salary in Chennai?</h3><p>Salary depends on skills, experience, company and role. Freshers may start with junior cloud or support positions and grow with practical experience.</p></div></div>
      </article>
    </div></section>

    <section className="wd-section" id="aws-course-details"><div className="wd-container">
      <SectionHeading label="COURSE INFORMATION" title="AWS Training Course Details" description="A quick overview of the learning level, format, project practice and support available through XpertsEdge Technologies."/>
      <div className="aws-details-card">
        <div className="aws-details-grid">{courseDetails.map(([label,value])=><div className="aws-detail-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
        <div className="aws-details-footer"><div><h3>Course Fees & Duration</h3><p>Fees and duration depend on course level, training mode and batch schedule. Contact the team for current pricing and timings.</p></div><a href="#enquire" className="wd-primary">Enquire About AWS Fees <ArrowRight size={16}/></a></div>
      </div>
    </div></section>

    <section className="wd-section wd-section-dark" id="aws-faq"><div className="wd-container">
      <SectionHeading label="YOUR QUESTIONS" title="AWS Training in Chennai — FAQs" description="Answers about beginners, AWS services, certification, careers, practical projects and batch availability."/>
      <div className="wd-faq-grid">{faqs.map(([question,answer])=><details key={question} className="wd-faq"><summary>{question}<ChevronDown size={17}/></summary><p>{answer}</p></details>)}</div>
    </div></section>

    <section className="wd-section wd-end-section" id="enquire"><div className="wd-container"><div className="wd-end-card">
      <div className="wd-end-copy"><Eyebrow>START YOUR CLOUD JOURNEY</Eyebrow><h2>Start Your Cloud Career with AWS Training in Chennai</h2>
        <p>Build practical cloud skills at XpertsEdge Technologies. Learn EC2, S3, VPC, IAM and AWS deployment through guided training and hands-on exercises.</p>
        <div className="wd-end-bullets"><span><CheckCircle2 size={18}/> Beginner-friendly AWS foundations</span><span><CheckCircle2 size={18}/> Practical cloud labs and projects</span><span><CheckCircle2 size={18}/> Certification and interview guidance</span></div>
        <span className="wd-location"><Globe2 size={16}/> Anna Nagar, Chennai · Online and classroom enquiries</span>
      </div>
      <AWSLeadForm />
    </div></div></section>
  </main>
}
