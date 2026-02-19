import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const schedule = [
  { day: 'Monday', short: 'Mon', hours: '09:00 AM – 08:00 PM' },
  { day: 'Tuesday', short: 'Tue', hours: '09:00 AM – 08:00 PM' },
  { day: 'Wednesday', short: 'Wed', hours: '09:00 AM – 08:00 PM' },
  { day: 'Thursday', short: 'Thu', hours: '09:00 AM – 08:00 PM' },
  { day: 'Friday', short: 'Fri', hours: '09:00 AM – 08:00 PM' },
  { day: 'Saturday', short: 'Sat', hours: '10:00 AM – 03:00 PM' },
  { day: 'Sunday', short: 'Sun', hours: '10:00 AM – 03:00 PM' },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const formRef = useRef(null)
  const scheduleRef = useRef(null)
  const infoRef = useRef(null)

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

    gsap.fromTo(
      formRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    gsap.fromTo(
      scheduleRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: scheduleRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    gsap.fromTo(
      infoRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: infoRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    const inputs = formRef.current.querySelectorAll('.form-field')
    inputs.forEach((input, i) => {
      gsap.fromTo(
        input,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          delay: i * 0.08,
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <section ref={sectionRef} className="contact" id="contact">
      <div className="contact__container">
        <h2 ref={headingRef} className="section-heading">
          <span className="section-heading__label">06</span>
          <span className="section-heading__text">Get in Touch</span>
        </h2>

        <p ref={infoRef} className="contact__info">
          Sessions are available in Carlton, online, or as walking consultations.
          Each meeting offers a recalibration for the nervous system — a pause to return
          to presence, clarity, and calm. You'll receive a personal reply within 24 hours.
        </p>

        <div className="contact__grid">
          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name">Your name</label>
              <input type="text" id="name" name="name" required autoComplete="name" />
            </div>
            <div className="form-field">
              <label htmlFor="email">Your email</label>
              <input type="email" id="email" name="email" required autoComplete="email" />
            </div>
            <div className="form-field">
              <label htmlFor="phone">Phone number</label>
              <input type="tel" id="phone" name="phone" autoComplete="tel" />
            </div>
            <div className="form-field">
              <label htmlFor="message">How can I best support you?</label>
              <textarea id="message" name="message" rows="4" required />
            </div>
            <button type="submit" className="contact-form__submit">
              <span>Send message</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>

          <div ref={scheduleRef} className="contact__schedule">
            <h3 className="contact__schedule-title">Availability</h3>
            <div className="schedule-list">
              {schedule.map((s) => (
                <div key={s.day} className="schedule-item">
                  <span className="schedule-item__day">{s.short}</span>
                  <span className="schedule-item__line" />
                  <span className="schedule-item__hours">{s.hours}</span>
                </div>
              ))}
            </div>

            <div className="contact__corporate">
              <h4>Corporate Partnerships</h4>
              <p>
                Head of Therapy at Omni Bali. Partnered with ALDI and Solas Mind for
                on-site mental health support and EAP services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
