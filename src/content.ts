import profileJson from '../content/profile.json'
import projectsJson from '../content/projects.json'
import certificatesJson from '../content/certificates.json'

export interface SkillGroup {
  group: string
  items: string[]
}

export interface Experience {
  role: string
  org: string
  period: string
  location: string
  points: string[]
}

export interface Profile {
  name: string
  firstName: string
  title: string
  subtitle: string
  pitch: string
  location: string
  email: string
  github: string
  githubUser: string
  linkedin: string
  resume: string
  avatar: string
  about: string[]
  education: { degree: string; school: string; period: string }[]
  skills: SkillGroup[]
  experience: Experience[]
}

export interface ProjectImage {
  src: string
  alt: string
}

export interface Project {
  id: string
  name: string
  tagline: string
  period: string
  featured: boolean
  description: string
  highlights: string[]
  stack: string[]
  repo: string | null
  live: string | null
  images: ProjectImage[]
  era: string
  dino: string
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  detail: string
  image: string | null
  file: string | null
}

export const profile = profileJson as Profile
export const projects = projectsJson as Project[]
export const certificates = certificatesJson as Certificate[]
