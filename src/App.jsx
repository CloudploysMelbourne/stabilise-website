import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Method from './components/Method'
import Services from './components/Services'
import Pathways from './components/Pathways'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [preloaderDone, setPreloaderDone] = useState(false)
  const mainRef = useRef(null)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (!preloaderDone) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [preloaderDone])

  const handlePreloaderComplete = () => {
    setPreloaderDone(true)
    document.body.classList.add('loaded')
  }

  return (
    <>
      <CustomCursor />
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}
      <Navigation visible={preloaderDone} />
      <main ref={mainRef} className={`main-content ${preloaderDone ? 'visible' : ''}`}>
        <Hero />
        <About />
        <Method />
        <Services />
        <Pathways />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
