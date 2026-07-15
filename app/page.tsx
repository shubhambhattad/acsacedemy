import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/ui/FloatingButtons'
import ExitPopup from '@/components/ui/ExitPopup'
import AnimationProvider from '@/components/ui/AnimationProvider'
import Hero from '@/components/sections/Hero'
import MarqueeTicker from '@/components/sections/MarqueeTicker'
import WhyUs from '@/components/sections/WhyUs'
import Courses from '@/components/sections/Courses'
import Assessment from '@/components/sections/Assessment'
import GoogleReviews from '@/components/sections/GoogleReviews'
import Counselling from '@/components/sections/Counselling'
import BlogCarousel from '@/components/sections/BlogCarousel'
import { sanityFetch } from '@/sanity/lib/live'
import { defineQuery } from 'next-sanity'
import { blogs as staticBlogs } from '@/data/blogs'

const COURSES_QUERY = defineQuery(`*[_type == "course"] | order(order asc)`)

const BLOGS_QUERY = defineQuery(`
  *[_type == "blogPost"] | order(publishedAt desc)[0...6] {
    _id,
    title,
    "slug": slug.current,
    category,
    author,
    readTime,
    publishedAt,
    excerpt,
    tags,
    "imageUrl": image.asset->url
  }
`)

export default async function Home() {
  const [coursesResult, blogsResult] = await Promise.all([
    sanityFetch({ query: COURSES_QUERY }),
    sanityFetch({ query: BLOGS_QUERY }),
  ])

  const courses = coursesResult.data as any[] | undefined
  const dynamicBlogs = blogsResult.data as any[] | undefined

  let blogsToRender = dynamicBlogs
  if (!blogsToRender || blogsToRender.length === 0) {
    blogsToRender = staticBlogs.map((b, idx) => ({
      _id: `static-${idx}`,
      title: b.title,
      slug: b.slug,
      category: b.category,
      author: b.author,
      readTime: b.readTime,
      publishedAt: b.publishedAt,
      excerpt: b.excerpt,
      imageUrl: b.imageUrl,
    }))
  }

  return (
    <>
      <AnimationProvider />
      <FloatingButtons />
      <ExitPopup />
      <Navbar />
      <main>
        <Hero />
        <MarqueeTicker />
        <WhyUs />
        <Courses initialCourses={courses} />
        <Assessment />
        <GoogleReviews />
        <Counselling />
        <BlogCarousel initialPosts={blogsToRender} />
      </main>
      <Footer />
    </>
  )
}
