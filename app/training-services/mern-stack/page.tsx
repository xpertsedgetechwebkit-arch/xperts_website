import type { Metadata } from 'next'
import '../web-development/web-development.css'
import './mern-stack.css'
import MERNStackLanding from './MERNStackLanding'

const path = '/training-services/mern-stack'
const description = 'Join the MERN Stack Course in Chennai at XpertsEdge Technologies. Learn MongoDB, Express.js, React.js and Node.js with practical sessions, real-time projects, coding practice and career guidance.'

export const metadata: Metadata = {
  title: 'MERN Stack Course in Chennai with Placement Assistance',
  description,
  alternates: { canonical: path },
  keywords: [
    'MERN Stack Training in Chennai',
    'MERN Stack Developer Course in Chennai',
    'MERN Stack Development Course in Chennai',
    'MERN Stack Training Institute in Chennai',
    'MERN Stack Classes in Chennai',
  ],
  openGraph: {
    title: 'MERN Stack Course in Chennai | XpertsEdge Technologies',
    description,
    url: `https://www.xpertsedgetech.com${path}`,
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function MERNStackPage() {
  return <MERNStackLanding />
}
