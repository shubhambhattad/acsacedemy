import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/ui/FloatingButtons'
import AnimationProvider from '@/components/ui/AnimationProvider'
import SuccessStories from '@/components/sections/SuccessStories'
import GoogleReviews from '@/components/sections/GoogleReviews'

export const metadata = {
  title: 'Success Stories | ACS Academy Pune',
  description: 'Read success stories from 10,000+ students who achieved their competitive exam goals with ACS Academy Pune.',
}

export default function SuccessStoriesPage() {
  return (
    <>
      <AnimationProvider />
      <FloatingButtons />
      <Navbar />
      <main>
        <SuccessStories />
        <GoogleReviews />
      </main>
      <Footer />
    </>
  )
}
