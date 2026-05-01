import { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

import Navbar from './components/Navbar'
import Loader from './components/Loader'
import ScrollTopButton from './components/ScrollTopButton'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ServicesSection from './sections/ServicesSection'
import BranchesSection from './sections/BranchesSection'
import VideosSection from './sections/VideosSection'
import TestimonialsSection from './sections/TestimonialsSection'
import FeaturesSection from './sections/FeaturesSection'
import ContactSection from './sections/ContactSection'
import Footer from './sections/Footer'

const App = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' })
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Loader loading={loading} />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <BranchesSection />
        <VideosSection />
        <TestimonialsSection />
        <FeaturesSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollTopButton />
    </>
  )
}

export default App

