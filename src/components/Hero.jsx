import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Hero() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const scrollHintRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const chars = titleRef.current.querySelectorAll('.char')

    gsap.fromTo(
      chars,
      { y: 120, opacity: 0, rotateX: 90 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1,
        stagger: 0.05,
        ease: 'power3.out',
        delay: 0.2,
      }
    )

    gsap.fromTo(
      subtitleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 0.7, duration: 1, delay: 1, ease: 'power3.out' }
    )

    gsap.fromTo(
      scrollHintRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, delay: 1.5 }
    )

    gsap.to(scrollHintRef.current.querySelector('.scroll-arrow'), {
      y: 8,
      repeat: -1,
      yoyo: true,
      duration: 0.8,
      ease: 'power1.inOut',
    })

    gsap.to(overlayRef.current, {
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      opacity: 0.8,
    })

    gsap.to(titleRef.current, {
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      y: -100,
      scale: 0.9,
      opacity: 0,
    })

    gsap.to(subtitleRef.current, {
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '60% top',
        scrub: true,
      },
      y: -60,
      opacity: 0,
    })
  }, [])

  const title = 'stabilise'
  const titleChars = title.split('').map((char, i) => (
    <span key={i} className="char" style={{ display: 'inline-block' }}>
      {char}
    </span>
  ))

  return (
    <section ref={sectionRef} className="hero" id="hero">
      <div ref={overlayRef} className="hero__overlay" />
      <div className="hero__particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }} />
        ))}
      </div>
      <div className="hero__content">
        <h1 ref={titleRef} className="hero__title">{titleChars}</h1>
        <p ref={subtitleRef} className="hero__subtitle">
          Awareness is the first step. Stillness is the practice. Presence is.
        </p>
      </div>
      <div ref={scrollHintRef} className="hero__scroll-hint">
        <span>Scroll to explore</span>
        <svg className="scroll-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  )
}
