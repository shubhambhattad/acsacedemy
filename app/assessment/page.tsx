import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/ui/FloatingButtons'
import Assessment from '@/components/sections/Assessment'

export const metadata: Metadata = {
  title: 'Free Exam Readiness Assessment | ACS Academy Pune',
  description:
    'Take ACS Academy’s free 15-question aptitude test for Banking, SSC, MBA, Law, Defence, MCA & CUET. Get your score, subject-wise breakdown and a personalised study plan instantly.',
  alternates: { canonical: '/assessment' },
}

export default function AssessmentPage() {
  return (
    <>
      <FloatingButtons />
      <Navbar />
      <main className="assessment-page">
        <Assessment />
      </main>
      <Footer />
    </>
  )
}
