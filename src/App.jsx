import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './sections/Hero'
import GrowthStats from './sections/GrowthStats'
import Services from './sections/Services'
import Steps from './sections/Steps'
import PaymentMethods from './sections/PaymentMethods'
import KeyFeatures from './sections/KeyFeatures'
import Story from './sections/Story'
import Advantages from './sections/Advantages'
import Benefits from './sections/Benefits'
import Affiliate from './sections/Affiliate'
import WhyChoose from './sections/WhyChoose'
import Testimonials from './sections/Testimonials'
import Countries from './sections/Countries'
import Faq from './sections/Faq'
import Blog from './sections/Blog'
import PaymentPartners from './sections/PaymentPartners'

export default function App() {
  // thin brand-coloured scroll progress bar (a small extra touch)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <div className="relative min-h-screen bg-ink">
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-brand-soft to-brand"
      />
      <Navbar />
      <main>
        <Hero />
        <GrowthStats />
        <Services />
        <Steps />
        <PaymentMethods />
        <KeyFeatures id="features" />
        <Story />
        <Advantages />
        <Benefits />
        <Affiliate />
        <WhyChoose />
        <KeyFeatures />
        <Testimonials />
        <Countries />
        <Faq />
        <Blog />
        <PaymentPartners />
      </main>
      <Footer />
    </div>
  )
}
