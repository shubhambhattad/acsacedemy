import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Blog from '@/components/sections/Blog'
import { sanityFetch } from '@/sanity/lib/live'
import { defineQuery } from 'next-sanity'

const BLOGS_QUERY = defineQuery(`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    author,
    readTime,
    publishedAt,
    excerpt,
    content,
    tags,
    "imageUrl": image.asset->url
  }
`)

export default async function BlogPage() {
  const { data: posts } = (await sanityFetch({ query: BLOGS_QUERY })) as { data: any[] | undefined }

  return (
    <>
      <Navbar />
      <main>
        <Blog initialPosts={posts} />
      </main>
      <Footer />
    </>
  )
}

