import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SuccessStories from '@/components/sections/SuccessStories'

export default function SuccessStoriesPage() {
  return (
    <>
      <Navbar />
      <main>
        <SuccessStories />
      </main>
      <Footer />
    </>
  )
}
