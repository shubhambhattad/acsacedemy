import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/ui/FloatingButtons'
import AnimationProvider from '@/components/ui/AnimationProvider'
import Faculty from '@/components/sections/Faculty'

export const metadata = {
  title: 'Faculty | ACS Academy Pune',
  description: 'Meet our expert faculty at ACS Academy Pune. Experienced teachers dedicated to your competitive exam success.',
}

export default function FacultyPage() {
  return (
    <>
      <AnimationProvider />
      <FloatingButtons />
      <Navbar />
      <main>
        <Faculty />
      </main>
      <Footer />
    </>
  )
}
