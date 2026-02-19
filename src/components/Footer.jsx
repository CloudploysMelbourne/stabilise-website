import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Footer() {
  const footerRef = useRef(null)
  const brandRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      brandRef.current,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [])

  return (
    <footer ref={footerRef} className="footer">
      <div className="footer__container">
        <div ref={brandRef} className="footer__brand">
          <span className="footer__logo">stabilise<span>™</span></span>
          <p className="footer__tagline">
            Awareness is the first step. Stillness is the practice. Presence is.
          </p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <h4>Sessions</h4>
            <a href="#services">Counselling</a>
            <a href="#services">Couples Counselling</a>
            <a href="#services">Coaching</a>
          </div>
          <div className="footer__col">
            <h4>Explore</h4>
            <a href="#about">About</a>
            <a href="#method">Method</a>
            <a href="#pathways">Growth</a>
          </div>
          <div className="footer__col">
            <h4>Connect</h4>
            <a href="#contact">Contact</a>
            <a href="#contact">Book a Session</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2026 stabilise™ &mdash; Neuroscience-Based Counselling & Coaching, Melbourne</p>
        </div>
      </div>
    </footer>
  )
}
