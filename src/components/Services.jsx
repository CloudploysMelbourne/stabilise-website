import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const services = [
  {
    title: 'Counselling',
    duration: '60 Minutes',
    price: '$140',
    features: ['Emotional grounding', 'Cognitive clarity', 'Practical coping strategies'],
    description:
      'A confidential space for reflection and regulation. Together, we explore the beliefs and experiences shaping your patterns.',
  },
  {
    title: 'Couples Counselling',
    duration: '2 Hours',
    price: '$220',
    badge: 'Popular',
    features: ['Relational attunement', 'Conflict repair', 'Emotional resilience'],
    description:
      'Strengthen communication and rebuild trust through evidence-based relational frameworks. Ongoing sessions: $180 / 60 min.',
  },
  {
    title: 'Coaching',
    duration: '60 Minutes',
    price: '$160',
    features: ['Goal direction', 'Neural habit change', 'Values-based momentum'],
    description:
      'Translate awareness into measurable action. Clarify goals, refine habits, and align daily behaviour with long-term purpose.',
  },
]

export default function Services() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardsRef = useRef([])
  const packRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current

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

    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.fromTo(
        card,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: i * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    if (packRef.current) {
      gsap.fromTo(
        packRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: packRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }
  }, [])

  return (
    <section ref={sectionRef} className="services" id="services">
      <div className="services__container">
        <h2 ref={headingRef} className="section-heading">
          <span className="section-heading__label">03</span>
          <span className="section-heading__text">Session Investment</span>
        </h2>

        <div className="services__grid">
          {services.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => (cardsRef.current[i] = el)}
              className={`service-card ${service.badge ? 'service-card--featured' : ''}`}
            >
              {service.badge && (
                <span className="service-card__badge">{service.badge}</span>
              )}
              <h3 className="service-card__title">{service.title}</h3>
              <div className="service-card__duration">{service.duration}</div>
              <div className="service-card__price">
                <span className="service-card__amount">{service.price}</span>
                <span className="service-card__per">/ session</span>
              </div>
              <p className="service-card__description">{service.description}</p>
              <ul className="service-card__features">
                {service.features.map((f) => (
                  <li key={f}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="service-card__cta">Book a session</button>
            </div>
          ))}
        </div>

        <div ref={packRef} className="services__packs">
          <div className="pack-banner">
            <div className="pack-banner__content">
              <h3>Session Packs Available</h3>
              <p>
                Prepaid packs give your brain the consistency it needs for meaningful change.
                Regular sessions strengthen neuroplasticity and create the emotional safety
                required for deep relational and behavioural shifts.
              </p>
            </div>
            <div className="pack-banner__options">
              <div className="pack-option">
                <span className="pack-option__count">6</span>
                <span className="pack-option__label">pack sessions</span>
              </div>
              <div className="pack-option">
                <span className="pack-option__count">8</span>
                <span className="pack-option__label">pack sessions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
