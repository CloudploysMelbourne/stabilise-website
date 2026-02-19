import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const pathways = [
  {
    title: 'Personal Development & Growth',
    description:
      'Transformation begins with awareness — the ability to observe your thoughts, emotions, and behaviours without being ruled by them. By engaging the brain\'s reward and motivation systems, new pathways for focus and creativity emerge.',
    outcomes: [
      'Deeper self-understanding and purpose',
      'Greater focus and cognitive clarity',
      'Sustainable motivation anchored in your values',
    ],
  },
  {
    title: 'Relationship & Couples Dynamics',
    description:
      'Relationships are emotional ecosystems — reflecting the regulation of two nervous systems in constant dialogue. When both partners learn to self-soothe and co-regulate, connection deepens and trust stabilises.',
    outcomes: [
      'Emotional attunement and trust',
      'Compassionate communication under stress',
      'Reconnection through mutual understanding',
    ],
  },
  {
    title: 'Mental & Emotional Awareness',
    description:
      'Emotional awareness is the most advanced form of self-regulation. Through interoception — the body\'s capacity to sense its internal state — you learn to recognise early physiological cues of stress before they become overwhelming.',
    outcomes: [
      'Resilience under pressure',
      'Reduced anxiety and reactivity',
      'A calm, stable emotional foundation',
    ],
  },
]

export default function Pathways() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const itemsRef = useRef([])
  const bgTextRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current

    gsap.to(bgTextRef.current, {
      xPercent: 20,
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

    itemsRef.current.forEach((item, i) => {
      if (!item) return

      const direction = i % 2 === 0 ? -1 : 1

      gsap.fromTo(
        item,
        { x: 80 * direction, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      const outcomes = item.querySelectorAll('.pathway__outcome')
      gsap.fromTo(
        outcomes,
        { x: 20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          scrollTrigger: {
            trigger: item,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, [])

  return (
    <section ref={sectionRef} className="pathways" id="pathways">
      <div ref={bgTextRef} className="pathways__bg-text">GROWTH</div>
      <div className="pathways__container">
        <h2 ref={headingRef} className="section-heading">
          <span className="section-heading__label">04</span>
          <span className="section-heading__text">Neural Pathways of Growth</span>
        </h2>

        <p className="pathways__intro">
          Growth happens across layers of awareness — personal, relational, and emotional.
          These pathways mirror how the brain itself develops: from individual regulation,
          to connection with others, to integration of emotion and meaning.
        </p>

        <div className="pathways__list">
          {pathways.map((pathway, i) => (
            <div
              key={pathway.title}
              ref={(el) => (itemsRef.current[i] = el)}
              className="pathway"
            >
              <div className="pathway__number">0{i + 1}</div>
              <div className="pathway__content">
                <h3 className="pathway__title">{pathway.title}</h3>
                <p className="pathway__description">{pathway.description}</p>
                <div className="pathway__outcomes">
                  <span className="pathway__outcomes-label">You'll experience</span>
                  {pathway.outcomes.map((outcome) => (
                    <div key={outcome} className="pathway__outcome">
                      <span className="pathway__outcome-dash">—</span>
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
