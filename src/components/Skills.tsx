import { profile } from '../content'
import { Reveal, Section } from './Section'

export function Skills() {
  return (
    <Section id="skills" era="Era 02 · Skills" title="The toolkit." lead="Front-end to back-end to model training, with the deployment and testing in between.">
      <div className="skills-grid">
        {profile.skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.08} className="skill-card">
            <h3>{g.group}</h3>
            <ul className="chips">
              {g.items.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
