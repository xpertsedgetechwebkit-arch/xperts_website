import type { Metadata } from 'next'
import '../web-development/web-development.css'
import './placement-training.css'
import PlacementTrainingLanding from './PlacementTrainingLanding'

const path = '/training-services/placement-training-institute-in-chennai'
const description = 'Join XpertsEdge Technologies for placement training in Chennai. Improve aptitude, reasoning, coding, technical skills and communication through practical training, interview preparation and career guidance for freshers and graduates.'

export const metadata: Metadata = {
  title: 'Placement Training Institute in Chennai | XpertsEdge Technologies',
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  keywords: [
    'Placement Training Institute in Chennai',
    'Placement Training for Freshers in Chennai',
    'Campus Placement Training in Chennai',
    'Aptitude and Reasoning Training in Chennai',
    'Technical Interview Preparation in Chennai',
    'IT Placement Training in Chennai',
    'Coding and Programming Training for Freshers',
    'Resume Building and Interview Preparation',
  ],
  openGraph: {
    title: 'Placement Training Institute in Chennai | XpertsEdge Technologies',
    description,
    url: `https://www.xpertsedgetech.com${path}`,
    type: 'website',
  },
}

export default function PlacementTrainingPage() {
  return <PlacementTrainingLanding />
}
