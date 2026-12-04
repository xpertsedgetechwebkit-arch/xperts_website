import type { Metadata } from 'next'
import '../web-development/web-development.css'
import './it-training.css'
import ITTrainingLanding from './ITTrainingLanding'

const path = '/training-services/it-training-institute-in-chennai'
const description = 'Explore IT training in Chennai at XpertsEdge Technologies. Learn web development, software testing, AWS, Azure, DevOps, programming and certifications through practical training, projects and career guidance.'

export const metadata: Metadata = {
  title: 'IT Training Institute in Chennai with Placement Assistance',
  description,
  alternates: { canonical: path },
  keywords: [
    'Best IT Training Institute in Chennai',
    'IT Training Courses in Chennai',
    'IT Courses in Chennai',
    'Software Training Institute in Chennai',
    'IT Coaching Institute in Chennai',
    'IT Training with Placement in Chennai',
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: 'IT Training Institute in Chennai | XpertsEdge Technologies',
    description,
    url: `https://www.xpertsedgetech.com${path}`,
    type: 'website',
  },
}

export default function ITTrainingPage() {
  return <ITTrainingLanding />
}
