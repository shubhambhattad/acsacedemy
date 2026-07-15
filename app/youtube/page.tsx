import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import YouTube from '@/components/sections/YouTube'
import { sanityFetch } from '@/sanity/lib/live'
import { defineQuery } from 'next-sanity'

const YOUTUBE_QUERY = defineQuery(`
  *[_type == "youtubeVideo"] | order(order asc) {
    _id,
    title,
    url,
    category,
    isFeatured,
    order
  }
`)

export default async function YouTubePage() {
  const { data: videos } = (await sanityFetch({ query: YOUTUBE_QUERY })) as { data: any[] | undefined }

  return (
    <>
      <Navbar />
      <main>
        <YouTube initialVideos={videos} />
      </main>
      <Footer />
    </>
  )
}
