import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import About from '@/components/sections/About'
import Founders from '@/components/sections/Founders'
import Timeline from '@/components/sections/Timeline'
import VisionMission from '@/components/sections/VisionMission'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <About />
        <VisionMission />
        <Founders />
        <Timeline />
      </main>
      <Footer />
    </>
  )
}
