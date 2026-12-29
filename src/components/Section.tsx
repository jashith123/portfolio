import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Footprint } from './Icons'

interface SectionProps {
  id: string
  era: string
  title: string
  lead?: string
  children: ReactNode
  className?: string
}

export function Section({ id, era, title, lead, children, className }: SectionProps) {
  const reduce = useReducedMotion()
  return (
    <section id={id} className={`section ${className ?? ''}`}>
      <div className="container">
        <motion.header
          className="section-head"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">
            <Footprint className="eyebrow-icon" /> {era}
          </p>
          <h2>{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </motion.header>
        {children}
      </div>
    </section>
  )
}

/** Fade-up wrapper for cards and list items. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
