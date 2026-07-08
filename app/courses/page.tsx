import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Courses from '@/components/sections/Courses'
import BatchTimings from '@/components/sections/BatchTimings'
import TestSeries from '@/components/sections/TestSeries'

export default function CoursesPage() {
  return (
    <>
      <Navbar />
      <main>
        <Courses />
        <BatchTimings />
        <TestSeries />
      </main>
      <Footer />
    </>
  )
}
