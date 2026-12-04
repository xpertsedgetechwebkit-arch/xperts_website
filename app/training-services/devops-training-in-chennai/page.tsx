import type { Metadata } from 'next'
import '../web-development/web-development.css'
import './devops-training.css'
import DevOpsTrainingLanding from './DevOpsTrainingLanding'

const path = '/training-services/devops-training-in-chennai'
const description = 'Join DevOps Training in Chennai at XpertsEdge Technologies. Learn AWS, Azure, Docker, Kubernetes, Jenkins, Git, Terraform, Ansible and CI/CD through hands-on training and practical projects.'

export const metadata: Metadata = {
  title: 'DevOps Training in Chennai with Placement Assistance',
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  keywords: [
    'DevOps Training in Chennai',
    'DevOps Course in Chennai',
    'AWS DevOps Training in Chennai',
    'Docker and Kubernetes Training in Chennai',
    'Jenkins CI/CD Pipeline Training',
  ],
  openGraph: {
    title: 'DevOps Training in Chennai | XpertsEdge Technologies',
    description,
    url: `https://www.xpertsedgetech.com${path}`,
    type: 'website',
  },
}

export default function DevOpsTrainingPage() {
  return <DevOpsTrainingLanding />
}
