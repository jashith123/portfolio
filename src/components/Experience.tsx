import { profile } from '../content'
import { Reveal, Section } from './Section'
import { Footprint } from './Icons'

export function Experience() {
  return (
    <Section id="experience" era="Era 04 · Experience" title="Internships and teams.">
      <ol className="timeline">
        {profile.experience.map((e, i) => (
          <li key={e.role + e.org}>
            <Reveal delay={i * 0.08} className="timeline-item">
              <span className="timeline-marker" aria-hidden="true">
                <Footprint />
              </span>
              <div className="timeline-card">
                <p className="project-meta">
                  <span>{e.period}</span>
                  <span>{e.location}</span>
                </p>
                <h3>{e.role}</h3>
                <p className="org">{e.org}</p>
                <ul className="highlights">
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
