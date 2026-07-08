import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/ui/FloatingButtons'
import ExitPopup from '@/components/ui/ExitPopup'
import AnimationProvider from '@/components/ui/AnimationProvider'
import Hero from '@/components/sections/Hero'
import MarqueeTicker from '@/components/sections/MarqueeTicker'
import WhyUs from '@/components/sections/WhyUs'
import GoogleReviews from '@/components/sections/GoogleReviews'
import Counselling from '@/components/sections/Counselling'

export default function Home() {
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
        <GoogleReviews />
        <Counselling />
      </main>
      <Footer />
    </>
  )
}
