import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

/** Three-toed dinosaur footprint, used as a marker and brand mark. */
export function Footprint(props: P) {
  return (
    <svg viewBox="0 0 64 64" width="1em" height="1em" fill="currentColor" aria-hidden="true" {...props}>
      <ellipse cx="32" cy="41" rx="13" ry="11" />
      <ellipse cx="16" cy="23" rx="5.5" ry="8.5" transform="rotate(-20 16 23)" />
      <ellipse cx="32" cy="16" rx="5.5" ry="9.5" />
      <ellipse cx="48" cy="23" rx="5.5" ry="8.5" transform="rotate(20 48 23)" />
    </svg>
  )
}

export function Bone(props: P) {
  return (
    <svg viewBox="0 0 64 24" width="2.6em" height="1em" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="9" cy="7" r="6" />
      <circle cx="9" cy="17" r="6" />
      <circle cx="55" cy="7" r="6" />
      <circle cx="55" cy="17" r="6" />
      <rect x="9" y="8" width="46" height="8" rx="4" />
    </svg>
  )
}

export function GitHubIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

export function LinkedInIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

export function MailIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

export function ExternalIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </svg>
  )
}

export function FileIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  )
}

/** Static T. rex silhouette for the no-WebGL fallback and small decorations. */
export function DinoSilhouette(props: P) {
  return (
    <svg viewBox="0 0 320 200" width="100%" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 150c20-10 38-16 62-22 10-3 18-8 28-16 12-10 26-18 44-20 10-1 18-2 26-6 6-3 10-7 14-13 6-9 14-16 26-18 16-2 34-2 50 6 12 6 22 14 30 24 6 8 8 16 10 24 1 5 6 6 12 6h-26c-2 6-6 10-12 12l-6 2c-4 2-8 4-14 4-6 1-12 0-18-2-4-2-8-2-12 0-6 2-10 6-14 10-6 6-12 10-20 12l-6 1 10 30h-16l-8-28c-4 0-8 0-12-1l-4 29h-16l2-30c-8-2-16-4-26-4-10-1-20-4-30-10-6-4-14-6-22-6-8 0-14 4-22 6-6 2-14 4-22 4z" />
      <circle cx="252" cy="78" r="4" fill="#0a0e0b" />
    </svg>
  )
}
