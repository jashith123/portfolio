import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useProgress } from '@react-three/drei'
import { profile, projects, type Project } from '../content'
import { useOnScreen, webglAvailable } from '../hooks'
import { Bone, DinoSilhouette, GitHubIcon, MailIcon, FileIcon } from './Icons'
import { STATIONS, animalById } from '../scene/tour'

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

/** Still version of the landscape: shown under the canvas while it loads, and when WebGL is unavailable. */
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

/** Download progress for the models, sky and textures (about 20 MB on first visit). */
function Loading({ progress, done }: { progress: number; done: boolean }) {
  if (done) return null
  return (
    <div className="hero-loading" role="status" aria-live="polite">
      <span className="hero-loading-bar" style={{ width: `${Math.max(4, progress)}%` }} />
      <span>Loading the valley · {Math.round(progress)}%</span>
    </div>
  )
}

const cardMotion = {
  initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -12, filter: 'blur(4px)' },
}

/** The project that belongs to the animal in frame. */
function TourCard({ project, index, animal, side }: { project: Project; index: number; animal: string; side: 'left' | 'right' }) {
  return (
    <motion.article
      key={project.id}
      className={`tour-card tour-card--${side}`}
      {...cardMotion}
      transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="eyebrow">
        <span className="pulse" />
        <span>
          Project {String(index).padStart(2, '0')} · {animal} · {project.period}
        </span>
      </p>
      <h2>{project.name}</h2>
      <p className="tour-tagline">{project.tagline}</p>
      <ul className="tour-points">
        {project.highlights.slice(0, 3).map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="chips chips-sm">
        {project.stack.slice(0, 8).map((s) => (
          <span className="chip" key={s}>
            {s}
          </span>
        ))}
      </div>
      <div className="btn-row">
        {project.live && (
          <a className="btn btn-amber btn-sm" href={project.live} target="_blank" rel="noreferrer">
            Live
          </a>
        )}
        {project.repo && (
          <a className="btn btn-ghost btn-sm" href={project.repo} target="_blank" rel="noreferrer">
            <GitHubIcon /> Code
          </a>
        )}
        <a className="btn btn-ghost btn-sm" href="#projects">
          Full details
        </a>
      </div>
    </motion.article>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const onScreen = useOnScreen(ref, '120px')
  const [webgl] = useState<boolean>(() => webglAvailable())
  const [explore, setExplore] = useState(false)
  const [station, setStation] = useState(0)
  const { progress, active: loading } = useProgress()
  const [ready, setReady] = useState(false)

  const last = STATIONS.length - 1
  const go = useCallback((i: number) => setStation(Math.max(0, Math.min(last, i))), [last])

  useEffect(() => {
    if (!loading && progress >= 100) setReady(true)
  }, [loading, progress])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (explore) setExplore(false)
        else setStation(0)
      }
      if (explore) return
      if (e.key === 'ArrowRight') go(station + 1)
      if (e.key === 'ArrowLeft') go(station - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [explore, station, go])

  const item = (i: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const } }

  const st = STATIONS[station]
  const project = st.projectId ? projects.find((p) => p.id === st.projectId) : undefined
  const touring = station > 0 && !explore
  const classes = ['hero', explore ? 'hero--explore' : '', touring ? 'hero--tour' : '', touring ? `hero--card-${st.side}` : ''].filter(Boolean).join(' ')

  return (
    <section id="top" className={classes} ref={ref}>
      <div className="hero-bg">
        <StillScene />
        {webgl === true && (
          <SceneBoundary fallback={null}>
            <Suspense fallback={null}>
              <DinoScene
                animate={!reduce}
                active={onScreen || explore}
                ready={ready}
                explore={explore}
                station={station}
                onPick={(id) => go(STATIONS.findIndex((s) => s.animal === id))}
              />
            </Suspense>
          </SceneBoundary>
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
          {webgl === true ? (
            <button type="button" className="btn btn-amber" onClick={() => go(1)} disabled={!ready}>
              Meet the projects
            </button>
          ) : (
            <a className="btn btn-amber" href="#projects">
              See projects
            </a>
          )}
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

      {webgl === true && (
        <>
          <AnimatePresence mode="wait">
            {touring && project && st.animal && (
              <TourCard key={st.id} project={project} index={station} animal={animalById(st.animal).label} side={st.side} />
            )}
          </AnimatePresence>

          <nav className={`tour-nav${ready && !explore ? ' is-on' : ''}`} aria-label="Project tour">
            <button type="button" className="tour-arrow" onClick={() => go(station - 1)} disabled={station === 0} aria-label="Previous">
              ←
            </button>
            <ol className="tour-dots">
              {STATIONS.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={i === station ? 'is-active' : ''}
                    onClick={() => go(i)}
                    aria-label={i === 0 ? 'Overview' : `Project ${i}: ${s.projectId}`}
                    aria-current={i === station ? 'step' : undefined}
                  />
                </li>
              ))}
            </ol>
            <button type="button" className="tour-arrow" onClick={() => go(station + 1)} disabled={station === last} aria-label="Next">
              →
            </button>
          </nav>

          <Loading progress={progress} done={ready} />
          <button type="button" className="explore-btn" onClick={() => setExplore((v) => !v)} aria-pressed={explore} disabled={!ready}>
            {explore ? 'Exit 3D view (Esc)' : 'Explore in 3D'}
          </button>
          <div className="explore-hint" aria-hidden={!explore}>
            Drag to look around · scroll to zoom · <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> to walk · <kbd>Esc</kbd> to exit
          </div>
        </>
      )}

      <a href="#about" className="scroll-hint" aria-label="Scroll to the next section">
        <Bone className="scroll-bone" />
        <span>Dig deeper</span>
      </a>
    </section>
  )
}
