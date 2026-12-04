import type { Metadata } from 'next'
import '../web-development/web-development.css'
import './aws-training.css'
import AWSTrainingLanding from './AWSTrainingLanding'

const path = '/training-services/aws-training-in-chennai'
const description = 'Join AWS Training in Chennai at XpertsEdge Technologies. Learn EC2, S3, IAM, VPC and cloud deployment with practical labs, real-time projects, certification guidance and placement assistance.'

export const metadata: Metadata = {
  title: 'AWS Training in Chennai with Placement Assistance',
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  keywords: [
    'AWS Course in Chennai',
    'AWS Certification Training in Chennai',
    'AWS Training Institute in Chennai',
  ],
  openGraph: {
    title: 'AWS Training in Chennai | XpertsEdge Technologies',
    description,
    url: `https://www.xpertsedgetech.com${path}`,
    type: 'website',
  },
}

export default function AWSTrainingPage() {
  return <AWSTrainingLanding />
}
