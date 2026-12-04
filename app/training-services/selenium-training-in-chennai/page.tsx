import type { Metadata } from 'next'
import '../web-development/web-development.css'
import './selenium-training.css'
import SeleniumTrainingLanding from './SeleniumTrainingLanding'

const path = '/training-services/selenium-training-in-chennai'
const description = 'Join Selenium Training in Chennai at XpertsEdge Technologies. Learn Java, Selenium WebDriver, TestNG, Maven, XPath and automation frameworks through hands-on training, practical projects and placement assistance.'

export const metadata: Metadata = {
  title: 'Selenium Training in Chennai with Placement Assistance',
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  keywords: [
    'Selenium Training in Chennai',
    'Selenium Course in Chennai',
    'Selenium Automation Testing Training',
    'Selenium WebDriver Training in Chennai',
    'Selenium with Java Training in Chennai',
    'Selenium Framework Development',
    'Selenium TestNG and Maven Training',
  ],
  openGraph: {
    title: 'Selenium Training in Chennai | XpertsEdge Technologies',
    description,
    url: `https://www.xpertsedgetech.com${path}`,
    type: 'website',
  },
}

export default function SeleniumTrainingPage() {
  return <SeleniumTrainingLanding />
}
