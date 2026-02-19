import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const testimonials = [
  {
    text: 'Leah has been phenomenal! Their expert guidance and support have helped me overcome challenges and grow professionally. Highly recommended!',
    author: 'Sophie',
  },
  {
    text: 'Her professionalism, empathy, and dedication are incredible. I recommend anyone in need of assistance to consider their services.',
    author: 'Adam',
  },
  {
    text: 'Her compassionate approach and insightful guidance have helped me overcome personal challenges and achieve my goals.',
    author: 'Matthew',
  },
  {
    text: 'Leah has been a crucial support system for me during a difficult time. I feel stronger and more empowered.',
    author: 'Marsha',
  },
  {
    text: 'After working with Stabilise Coaching, I feel more confident and in control. Their guidance helped me find inner stability.',
    author: 'David',
  },
  {
    text: 'I finally feel like I have the tools and support I need to overcome my challenges. The tailored approach has been invaluable.',
    author: 'Aaron',
  },
]

export default function Testimonials() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const trackRef = useRef(null)
  const cardsRef = useRef([])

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

    const track = trackRef.current
    const totalWidth = track.scrollWidth - track.parentElement.clientWidth

    gsap.to(track, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top 20%',
        end: () => `+=${totalWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    })

    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.1,
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, [])

  return (
    <section ref={sectionRef} className="testimonials" id="testimonials">
      <div className="testimonials__container">
        <h2 ref={headingRef} className="section-heading">
          <span className="section-heading__label">05</span>
          <span className="section-heading__text">Words of Growth</span>
        </h2>

        <div className="testimonials__track-wrapper">
          <div ref={trackRef} className="testimonials__track">
            {testimonials.map((t, i) => (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className="testimonial-card"
              >
                <svg className="testimonial-card__quote" viewBox="0 0 40 40" width="40" height="40">
                  <text x="0" y="36" fontSize="48" fill="currentColor" opacity="0.15">"</text>
                </svg>
                <p className="testimonial-card__text">{t.text}</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">
                    {t.author[0]}
                  </div>
                  <span>{t.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
