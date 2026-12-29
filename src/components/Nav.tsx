import { useEffect, useState } from 'react'
import { profile } from '../content'
import { Footprint } from './Icons'

const links = [
  ['#about', 'About'],
  ['#skills', 'Skills'],
  ['#projects', 'Projects'],
  ['#experience', 'Experience'],
  ['#certificates', 'Certificates'],
  ['#contact', 'Contact'],
] as const

export function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`nav ${solid ? 'nav-solid' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label={`${profile.name}, home`}>
          <Footprint className="brand-icon" />
          <span>{profile.firstName}</span>
        </a>
        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Sections">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="btn btn-sm btn-amber" href={profile.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            Resume
          </a>
        </nav>
        <button className="nav-toggle" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
