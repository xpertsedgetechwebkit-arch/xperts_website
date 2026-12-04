import type { Metadata } from 'next'
import '../web-development/web-development.css'
import './java-full-stack.css'
import JavaFullStackLanding from './JavaFullStackLanding'

const path = '/training-services/java-full-stack'
const description = 'Join Java Full Stack Course in Chennai at XpertsEdge Technologies. Learn Core Java, Advanced Java, Spring Boot, Hibernate, React, HTML, CSS, JavaScript and MySQL through practical training, projects and placement assistance.'

export const metadata: Metadata = {
  title: 'Java Full Stack Course in Chennai with Placement Assistance',
  description,
  alternates: { canonical: path },
  keywords: [
    'Java Full Stack Training in Chennai',
    'Java Full Stack Developer Course in Chennai',
    'Java Full Stack Development Course in Chennai',
    'Java Full Stack Training Institute in Chennai',
    'Java Full Stack Classes in Chennai',
  ],
  openGraph: {
    title: 'Java Full Stack Course in Chennai | XpertsEdge Technologies',
    description,
    url: `https://www.xpertsedgetech.com${path}`,
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function JavaFullStackPage() {
  return <JavaFullStackLanding />
}
