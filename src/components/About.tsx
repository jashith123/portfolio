import { profile } from '../content'
import { Reveal, Section } from './Section'
import { GitHubIcon, LinkedInIcon } from './Icons'

export function About() {
  const edu = profile.education[0]
  return (
    <Section id="about" era="Era 01 · About" title="From a blank folder to something people can install.">
      <div className="about-grid">
        <Reveal className="about-text">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.12} className="about-card">
          <img className="avatar" src={profile.avatar} alt={`${profile.name} on GitHub`} width={96} height={96} loading="lazy" />
          <h3>{profile.name}</h3>
          <p className="muted">{profile.title}</p>
          <dl className="facts">
            <div>
              <dt>Studying</dt>
              <dd>
                {edu.degree}
                <br />
                <span className="muted">{edu.school}</span>
                <br />
                <span className="muted">{edu.period}</span>
              </dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Currently</dt>
              <dd>Building SwiftRide and looking for internship / developer roles</dd>
            </div>
          </dl>
          <div className="btn-row">
            <a className="btn btn-sm btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              <GitHubIcon /> {profile.githubUser}
            </a>
            <a className="btn btn-sm btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
