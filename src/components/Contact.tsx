import { profile } from '../content'
import { Reveal, Section } from './Section'
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

export function Contact() {
  return (
    <Section id="contact" era="Era 06 · Contact" title="Let's build something that outlives the asteroid." className="contact">
      <Reveal className="contact-card">
        <p className="lead">
          I am based in {profile.location} and open to internships and developer roles, on-site or remote. The fastest way to reach me is email.
        </p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          <MailIcon /> {profile.email}
        </a>
        <div className="btn-row">
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
            <GitHubIcon /> GitHub
          </a>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon /> LinkedIn
          </a>
          <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
            <FileIcon /> Resume (PDF)
          </a>
        </div>
      </Reveal>
    </Section>
  )
}

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {year} {profile.name}. Built with React, three.js and framer-motion. Dinosaurs by Grab3D (CC0) and vinish.dev (CC BY 4.0); sky, ground and plants by Poly Haven (CC0).
        </p>
        <a href="#top">Back to the surface ↑</a>
      </div>
    </footer>
  )
}
