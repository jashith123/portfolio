import { useState } from 'react'
import { profile, projects, type Project } from '../content'
import { Reveal, Section } from './Section'
import { ExternalIcon, Footprint, GitHubIcon } from './Icons'

function Gallery({ project }: { project: Project }) {
  const [idx, setIdx] = useState(0)
  const imgs = project.images
  if (imgs.length === 0) {
    return (
      <div className="gallery gallery-empty" aria-hidden="true">
        <Footprint />
        <span>{project.dino}</span>
      </div>
    )
  }
  const cur = imgs[Math.min(idx, imgs.length - 1)]
  return (
    <div className="gallery">
      <a href={cur.src} target="_blank" rel="noreferrer" className="gallery-main" aria-label={`Open screenshot: ${cur.alt}`}>
        <img className="gallery-bg" src={cur.src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img className="gallery-img" src={cur.src} alt={cur.alt} loading="lazy" decoding="async" />
      </a>
      {imgs.length > 1 && (
        <div className="gallery-thumbs" role="tablist" aria-label={`${project.name} screenshots`}>
          {imgs.map((im, i) => (
            <button
              key={im.src}
              role="tab"
              aria-selected={i === idx}
              className={`thumb ${i === idx ? 'is-active' : ''}`}
              onClick={() => setIdx(i)}
              title={im.alt}
            >
              <img src={im.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function Links({ p }: { p: Project }) {
  return (
    <div className="btn-row">
      {p.live && (
        <a className="btn btn-sm btn-amber" href={p.live} target="_blank" rel="noreferrer">
          <ExternalIcon /> Live
        </a>
      )}
      {p.repo && (
        <a className="btn btn-sm btn-ghost" href={p.repo} target="_blank" rel="noreferrer">
          <GitHubIcon /> Code
        </a>
      )}
    </div>
  )
}

function Featured({ p, flip, delay }: { p: Project; flip: boolean; delay: number }) {
  return (
    <Reveal delay={delay} className={`project-featured ${flip ? 'is-flipped' : ''}`}>
      <Gallery project={p} />
      <div className="project-body">
        <p className="project-meta">
          <span className="era-tag">{p.era}</span>
          <span>{p.period}</span>
        </p>
        <h3>{p.name}</h3>
        <p className="project-tagline">{p.tagline}</p>
        <p>{p.description}</p>
        {p.highlights.length > 0 && (
          <ul className="highlights">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <ul className="chips chips-sm">
          {p.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        <Links p={p} />
      </div>
    </Reveal>
  )
}

function Card({ p, delay }: { p: Project; delay: number }) {
  return (
    <Reveal delay={delay} className="project-card">
      <Gallery project={p} />
      <div className="project-body">
        <p className="project-meta">
          <span className="era-tag">{p.era}</span>
          <span>{p.period}</span>
        </p>
        <h3>{p.name}</h3>
        <p className="project-tagline">{p.tagline}</p>
        <p className="project-desc">{p.description}</p>
        <ul className="chips chips-sm">
          {p.stack.slice(0, 6).map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        <Links p={p} />
      </div>
    </Reveal>
  )
}

export function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  return (
    <Section id="projects" era="Era 03 · Projects" title="Things I have built and shipped." lead="The two big ones first, then the rest of the dig site.">
      <div className="featured-list">
        {featured.map((p, i) => (
          <Featured key={p.id} p={p} flip={i % 2 === 1} delay={0.05} />
        ))}
      </div>
      <div className="projects-grid">
        {rest.map((p, i) => (
          <Card key={p.id} p={p} delay={(i % 3) * 0.08} />
        ))}
      </div>
      <p className="center muted more-repos">
        More experiments and coursework on{' '}
        <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">
          GitHub <ExternalIcon />
        </a>
      </p>
    </Section>
  )
}
