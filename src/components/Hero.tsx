import { Component, lazy, Suspense, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../content'
import { useOnScreen, webglAvailable } from '../hooks'
import { Bone, DinoSilhouette, GitHubIcon, MailIcon, FileIcon } from './Icons'

const DinoScene = lazy(() => import('../scene/DinoScene'))

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(err: unknown) {
    console.warn('3D scene failed, showing the still version instead:', err)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** Still version of the landscape: used while the 3D bundle loads, and when WebGL is unavailable. */
function StillScene() {
  return (
    <div className="hero-still" aria-hidden="true">
      <div className="still-moon" />
      <div className="still-volcano" />
      <div className="still-hills still-hills-far" />
      <div className="still-hills still-hills-near" />
      <DinoSilhouette className="still-dino" />
    </div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const onScreen = useOnScreen(ref, '120px')
  const [webgl] = useState<boolean>(() => webglAvailable())

  const item = (i: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const } }

  return (
    <section id="top" className="hero" ref={ref}>
      <div className="hero-bg">
        {webgl === true ? (
          <SceneBoundary fallback={<StillScene />}>
            <Suspense fallback={<StillScene />}>
              <DinoScene animate={!reduce} active={onScreen} />
            </Suspense>
          </SceneBoundary>
        ) : (
          <StillScene />
        )}
        <div className="hero-scrim" />
      </div>

      <div className="container hero-content">
        <motion.p className="eyebrow" {...item(0)}>
          <span className="pulse" />
          <span>
            {profile.location}
            <span className="hide-sm"> · {profile.subtitle}</span>
          </span>
        </motion.p>
        <motion.h1 {...item(1)}>
          <span className="h1-line">{profile.firstName}</span>
          <span className="h1-line h1-accent">{profile.name.split(' ').slice(1).join(' ')}</span>
        </motion.h1>
        <motion.p className="hero-title" {...item(2)}>
          {profile.title}
        </motion.p>
        <motion.p className="hero-pitch" {...item(3)}>
          {profile.pitch}
        </motion.p>
        <motion.div className="btn-row" {...item(4)}>
          <a className="btn btn-amber" href="#projects">
            See projects
          </a>
          <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
            <FileIcon /> Resume (PDF)
          </a>
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
            <GitHubIcon /> GitHub
          </a>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
            <MailIcon /> Email
          </a>
        </motion.div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to the next section">
        <Bone className="scroll-bone" />
        <span>Dig deeper</span>
      </a>
    </section>
  )
}
