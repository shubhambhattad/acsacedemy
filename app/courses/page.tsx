import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Courses from '@/components/sections/Courses'
import BatchTimings from '@/components/sections/BatchTimings'
import TestSeries from '@/components/sections/TestSeries'
import { sanityFetch } from '@/sanity/lib/live'
import { defineQuery } from 'next-sanity'

const COURSES_QUERY = defineQuery(`*[_type == "course"] | order(order asc)`)

export default async function CoursesPage() {
  const { data: courses } = (await sanityFetch({ query: COURSES_QUERY })) as { data: any[] | undefined }

  return (
    <>
      <Navbar />
      <main>
        <Courses initialCourses={courses} />
        <BatchTimings />
        <TestSeries />
      </main>
      <Footer />
    </>
  )
}

