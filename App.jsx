import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import WellnessSupport from './components/WellnessSupport'
import Benefits from './components/Benefits'
import FacialCupping from './components/FacialCupping'
import SpecialOffer from './components/SpecialOffer'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WellnessSupport />
      <Benefits />
      <FacialCupping />
      <SpecialOffer />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingCTA />
    </>
  )
}
