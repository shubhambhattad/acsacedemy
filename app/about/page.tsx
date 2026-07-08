import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import About from '@/components/sections/About'
import Founders from '@/components/sections/Founders'
import Timeline from '@/components/sections/Timeline'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <About />
        <Founders />
        <Timeline />
      </main>
      <Footer />
    </>
  )
}
