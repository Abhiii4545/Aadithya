import Preloader from './components/Preloader'
import SmoothScroll from './components/SmoothScroll'
import ScrollProgress from './components/ScrollProgress'
import Cursor from './components/Cursor'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Statement from './components/Statement'
import Work from './components/Work'
import LoopBanner from './components/LoopBanner'
import Skills from './components/Skills'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Preloader />
      <SmoothScroll />
      <ScrollProgress />
      <Cursor />
      <Background />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Statement />
        <Work />
        <LoopBanner items={['AI', 'Full-Stack', 'Security', 'Systems', 'Agents']} />
        <Skills />
        <Services />
        <Pricing />
        <Experience />
        <Testimonials />
        <FAQ />
        <LoopBanner items={['Let’s build something', 'Get in touch']} href="#contact" reverse />
        <Contact />
      </main>
    </div>
  )
}
