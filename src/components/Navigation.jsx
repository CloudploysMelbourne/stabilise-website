import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Method', href: '#method' },
  { label: 'Services', href: '#services' },
  { label: 'Growth', href: '#pathways' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation({ visible }) {
  const navRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (visible) {
      gsap.fromTo(
        navRef.current,
        { y: -60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power3.out' }
      )
    }
  }, [visible])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav ref={navRef} className={`nav ${visible ? 'nav--visible' : ''} ${menuOpen ? 'nav--open' : ''}`}>
      <a href="#" className="nav__brand" onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}>
        stabilise<span className="nav__tm">™</span>
      </a>

      <button className="nav__toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span /><span /><span />
      </button>

      <div className="nav__links">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav__link"
            onClick={(e) => handleNavClick(e, item.href)}
          >
            {item.label}
          </a>
        ))}
        <a href="#contact" className="nav__link nav__link--cta" onClick={(e) => handleNavClick(e, '#contact')}>
          Book a session
        </a>
      </div>
    </nav>
  )
}
