import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null)
  const yearLeftRef = useRef(null)
  const yearRightRef = useRef(null)
  const brandRef = useRef(null)
  const taglineRef = useRef(null)
  const lineRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    tl.set(containerRef.current, { visibility: 'visible' })

    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.2, ease: 'power3.inOut' }
    )

    tl.fromTo(
      yearLeftRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )

    tl.fromTo(
      yearRightRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )

    tl.fromTo(
      brandRef.current,
      { y: 40, opacity: 0, letterSpacing: '0.5em' },
      { y: 0, opacity: 1, letterSpacing: '0.3em', duration: 1, ease: 'power3.out' },
      '-=0.4'
    )

    tl.fromTo(
      taglineRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 0.6, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    )

    tl.fromTo(
      ctaRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.2'
    )

    const handleClick = () => {
      const exitTl = gsap.timeline({
        onComplete: onComplete,
      })

      exitTl.to(ctaRef.current, { opacity: 0, y: -10, duration: 0.3 })
      exitTl.to(taglineRef.current, { opacity: 0, y: -10, duration: 0.3 }, '-=0.2')
      exitTl.to(brandRef.current, { opacity: 0, scale: 1.1, duration: 0.4 }, '-=0.2')
      exitTl.to(yearLeftRef.current, { x: -100, opacity: 0, duration: 0.5 }, '-=0.3')
      exitTl.to(yearRightRef.current, { x: 100, opacity: 0, duration: 0.5 }, '-=0.5')
      exitTl.to(lineRef.current, { scaleX: 0, duration: 0.4 }, '-=0.3')
      exitTl.to(containerRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.8,
        ease: 'power3.inOut',
      })
    }

    const cta = ctaRef.current
    cta.addEventListener('click', handleClick)

    return () => cta.removeEventListener('click', handleClick)
  }, [onComplete])

  return (
    <div ref={containerRef} className="preloader" style={{ visibility: 'hidden' }}>
      <div className="preloader__bg" />
      <div className="preloader__content">
        <div className="preloader__years">
          <span ref={yearLeftRef} className="preloader__year preloader__year--left">20</span>
          <span ref={yearRightRef} className="preloader__year preloader__year--right">26</span>
        </div>
        <div ref={lineRef} className="preloader__line" />
        <h1 ref={brandRef} className="preloader__brand">stabilise</h1>
        <p ref={taglineRef} className="preloader__tagline">
          Counselling &middot; Coaching &middot; Yoga Therapy
        </p>
        <button ref={ctaRef} className="preloader__cta">
          <span>Start exploring</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
