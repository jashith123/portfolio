import { useEffect, useState } from 'react'
import { certificates, type Certificate } from '../content'
import { Reveal, Section } from './Section'
import { Bone, ExternalIcon } from './Icons'

export function Certificates() {
  const [open, setOpen] = useState<Certificate | null>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <Section id="certificates" era="Era 05 · Certificates" title="Fossil record.">
      <div className="cert-grid">
        {certificates.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.08} className="cert-card">
            {c.image ? (
              <button className="cert-image" onClick={() => setOpen(c)} aria-label={`View certificate: ${c.title}`}>
                <img src={c.image} alt={c.title} loading="lazy" decoding="async" />
              </button>
            ) : (
              <div className="cert-image cert-placeholder" aria-hidden="true">
                <Bone />
                <span>Certificate image coming soon</span>
              </div>
            )}
            <div className="cert-body">
              <p className="project-meta">
                <span>{c.date}</span>
              </p>
              <h3>{c.title}</h3>
              <p className="org">{c.issuer}</p>
              <p className="muted small">{c.detail}</p>
              {c.file && (
                <a className="link" href={c.file} target="_blank" rel="noreferrer">
                  Open full size <ExternalIcon />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {open && open.image && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={open.image} alt={open.title} />
            <figcaption>
              {open.title} · {open.issuer}
            </figcaption>
            <button className="btn btn-sm btn-ghost lightbox-close" onClick={() => setOpen(null)}>
              Close
            </button>
          </figure>
        </div>
      )}
    </Section>
  )
}
