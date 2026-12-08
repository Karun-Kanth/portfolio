import { useEffect, useState } from 'react'
import { mediaUrl, profile } from '../data/resume'
import { scrollToId } from '../hooks/useReveal'

const links = [
  { id: 'about', label: 'About' },
  { id: 'pipeline', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'ai', label: 'AI Lab' },
  { id: 'media', label: 'Media' },
  { id: 'projects', label: 'Projects' },
  { id: 'build', label: 'Build' },
  { id: 'achievements', label: 'Wins' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const positions = links
        .map((l) => {
          const el = document.getElementById(l.id)
          if (!el) return { id: l.id, top: Infinity }
          return { id: l.id, top: Math.abs(el.getBoundingClientRect().top - 120) }
        })
        .sort((a, b) => a.top - b.top)
      if (positions[0] && positions[0].top < 400) setActive(positions[0].id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a
          href="#top"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img
            src={mediaUrl(profile.photo)}
            alt=""
            className="nav-dp"
            width={28}
            height={28}
          />
          {profile.shortName}
        </a>

        <button
          className="nav-toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault()
                go(l.id)
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-cta"
            onClick={(e) => {
              e.preventDefault()
              go('contact')
            }}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
