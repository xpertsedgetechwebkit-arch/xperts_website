import type { Metadata } from 'next'
import '../web-development/web-development.css'
import './playwright-training.css'
import PlaywrightTrainingLanding from './PlaywrightTrainingLanding'

const path = '/training-services/playwright-automation-course-in-chennai'
const description = 'Join the Playwright Automation Course in Chennai at XpertsEdge Technologies. Learn JavaScript, TypeScript, browser automation, API testing and framework development with practical projects and placement assistance.'

export const metadata: Metadata = {
  title: 'Playwright Automation Course in Chennai with Placement Assistance',
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  keywords: [
    'Playwright Automation Course in Chennai',
    'Playwright Automation Testing Course in Chennai',
    'Playwright with TypeScript Training',
    'Playwright with JavaScript Course',
    'Playwright API Testing Training',
    'End-to-End Automation Testing Course in Chennai',
    'Playwright Training for Beginners',
  ],
  openGraph: {
    title: 'Playwright Automation Course in Chennai | XpertsEdge Technologies',
    description,
    url: `https://www.xpertsedgetech.com${path}`,
    type: 'website',
  },
}

export default function PlaywrightTrainingPage() {
  return <PlaywrightTrainingLanding />
}
