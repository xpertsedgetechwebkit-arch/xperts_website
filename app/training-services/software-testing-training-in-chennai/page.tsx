import type { Metadata } from 'next'
import '../web-development/web-development.css'
import './software-testing.css'
import SoftwareTestingLanding from './SoftwareTestingLanding'

const path = '/training-services/software-testing-training-in-chennai'
const description = 'Join Software Testing Training in Chennai at XpertsEdge Technologies. Learn Manual Testing, Selenium, Java and API Testing with practical projects and placement assistance.'

export const metadata: Metadata = {
  title: 'Software Testing Training in Chennai with Placement Assistance',
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  keywords: [
    'Software Testing Training in Chennai',
    'Software Testing Course in Chennai',
    'Manual Testing Training in Chennai',
    'Automation Testing Training in Chennai',
  ],
  openGraph: {
    title: 'Software Testing Training in Chennai | XpertsEdge Technologies',
    description,
    url: `https://www.xpertsedgetech.com${path}`,
    type: 'website',
  },
}

export default function SoftwareTestingPage() {
  return <SoftwareTestingLanding />
}
