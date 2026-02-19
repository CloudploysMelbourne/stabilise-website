import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function About() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const textBlocksRef = useRef([])
  const imageFrameRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current

    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.5,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 30%',
          scrub: true,
        },
      }
    )

    gsap.fromTo(
      headingRef.current,
      { y: 80, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
      {
        y: 0,
        opacity: 1,
        clipPath: 'inset(0% 0 0 0)',
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    textBlocksRef.current.forEach((block, i) => {
      if (!block) return
      gsap.fromTo(
        block,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: i * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    gsap.fromTo(
      imageFrameRef.current,
      { scale: 1.2, opacity: 0, clipPath: 'inset(10% 10% 10% 10%)' },
      {
        scale: 1,
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imageFrameRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    gsap.to(imageFrameRef.current, {
      yPercent: -15,
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  }, [])

  return (
    <section ref={sectionRef} className="about" id="about">
      <div ref={lineRef} className="section-line" />
      <div className="about__container">
        <div className="about__text">
          <h2 ref={headingRef} className="section-heading">
            <span className="section-heading__label">01</span>
            <span className="section-heading__text">Meet Leah</span>
          </h2>

          <div ref={(el) => (textBlocksRef.current[0] = el)} className="about__block">
            <p className="text-reveal">
              I am a PACFA-registered Clinical Counsellor, an ICF ACC-accredited Coach, and a
              Yoga Teacher. My work brings neuroscience, psychology, and mindful embodiment
              together to help individuals and couples stabilise the mind, rebuild trust in
              the body, and re-establish direction.
            </p>
          </div>

          <div ref={(el) => (textBlocksRef.current[1] = el)} className="about__block">
            <p className="text-reveal">
              Growth does not occur in isolation; it arises from the integrated system of mind
              and body. I draw from Acceptance and Commitment Therapy, Positive Psychology, and
              mindfulness because each activates distinct neural pathways — attention, emotional
              regulation, and meaning-making.
            </p>
          </div>

          <div ref={(el) => (textBlocksRef.current[2] = el)} className="about__block">
            <p className="text-reveal text-reveal--accent">
              The heart of my practice was formed long before my qualifications.
              Stabilise was created in memory of my mother, whose strength, empathy,
              and quiet wisdom shaped how I understand healing.
            </p>
          </div>

          <div ref={(el) => (textBlocksRef.current[3] = el)} className="about__highlights">
            <div className="highlight-item">
              <span className="highlight-item__number">PACFA & ICF</span>
              <span className="highlight-item__label">accredited</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-item__number">10+</span>
              <span className="highlight-item__label">years experience</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-item__number">In-person</span>
              <span className="highlight-item__label">& online sessions</span>
            </div>
          </div>
        </div>

        <div className="about__visual">
          <div ref={imageFrameRef} className="about__image-frame">
            <div className="about__image-placeholder">
              <div className="about__image-glow" />
              <svg viewBox="0 0 200 200" className="about__abstract">
                <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(200,180,160,0.15)" strokeWidth="0.5" />
                <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(200,180,160,0.1)" strokeWidth="0.5" />
                <circle cx="100" cy="100" r="40" fill="none" stroke="rgba(200,180,160,0.08)" strokeWidth="0.5" />
                <path d="M100 20 Q140 60 100 100 Q60 140 100 180" fill="none" stroke="rgba(200,180,160,0.2)" strokeWidth="0.5" />
                <path d="M20 100 Q60 60 100 100 Q140 140 180 100" fill="none" stroke="rgba(200,180,160,0.2)" strokeWidth="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
