import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/ui/FloatingButtons'
import AnimationProvider from '@/components/ui/AnimationProvider'
import YouTube from '@/components/sections/YouTube'

export const metadata = {
  title: 'YouTube Channel | ACS Academy Pune',
  description: 'Watch free educational videos, exam tips, and lectures from ACS Academy Pune on YouTube.',
}

export default function YouTubePage() {
  return (
    <>
      <AnimationProvider />
      <FloatingButtons />
      <Navbar />
      <main>
        <YouTube />
      </main>
      <Footer />
    </>
  )
}
