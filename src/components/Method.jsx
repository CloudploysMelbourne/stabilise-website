import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const methods = [
  {
    title: 'Counselling',
    subtitle: 'Creating safety and insight',
    description:
      'Safety is the foundation of neuroplasticity. When the body feels safe, the prefrontal cortex comes online. Through counselling, we create that space of grounded regulation — examining the beliefs and experiences that shape your current patterns.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="method-icon">
        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <path d="M32 12v40M12 32h40" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Coaching',
    subtitle: 'Translating awareness into action',
    description:
      'Once the nervous system stabilises, we engage the brain\'s executive networks. Through reflective questioning, value alignment, and achievable goal-setting, we strengthen the neural pathways that support follow-through and self-trust.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="method-icon">
        <path d="M16 48L32 16L48 48" stroke="currentColor" strokeWidth="1.5" />
        <path d="M22 38h20" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <circle cx="32" cy="16" r="3" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: 'Integration',
    subtitle: 'The synergy of both',
    description:
      'Counselling and coaching stimulate different but complementary regions of the brain. When integrated, they create coherence — a balance between emotional awareness and cognitive control that makes change sustainable and self-directed.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="method-icon">
        <circle cx="24" cy="32" r="16" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <circle cx="40" cy="32" r="16" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <path d="M32 20v24" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function Method() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const introRef = useRef(null)
  const cardsRef = useRef([])
  const bgTextRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current

    gsap.to(bgTextRef.current, {
      xPercent: -30,
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    })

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

    gsap.fromTo(
      introRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: introRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    cardsRef.current.forEach((card, i) => {
      if (!card) return

      gsap.fromTo(
        card,
        {
          y: 80,
          opacity: 0,
          rotateY: i % 2 === 0 ? -5 : 5,
        },
        {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1,
          delay: i * 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, [])

  return (
    <section ref={sectionRef} className="method" id="method">
      <div ref={bgTextRef} className="method__bg-text">METHOD</div>
      <div className="method__container">
        <h2 ref={headingRef} className="section-heading">
          <span className="section-heading__label">02</span>
          <span className="section-heading__text">The Stabilise Method</span>
        </h2>

        <p ref={introRef} className="method__intro">
          Sustainable change begins with neuroplasticity — the brain's ability to reorganise
          itself through attention and experience. By combining Acceptance and Commitment Therapy,
          Positive Psychology, and Polyvagal Theory, we train the nervous system to respond
          rather than react.
        </p>

        <div className="method__cards">
          {methods.map((method, i) => (
            <div
              key={method.title}
              ref={(el) => (cardsRef.current[i] = el)}
              className="method-card"
            >
              <div className="method-card__number">0{i + 1}</div>
              <div className="method-card__icon">{method.icon}</div>
              <h3 className="method-card__title">{method.title}</h3>
              <p className="method-card__subtitle">{method.subtitle}</p>
              <p className="method-card__description">{method.description}</p>
              <div className="method-card__line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
