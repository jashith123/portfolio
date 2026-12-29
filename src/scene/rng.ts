/** Where the T. rex walks: centre and radius of its circle. */
export const ARENA = { cx: 3.4, cz: -1.2, r: 4.4 }

/** Small deterministic PRNG so the landscape is identical on every visit. */
export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Layered sine "noise" for the ground. Cheap and good enough for a low-poly look. */
export function groundHeight(x: number, z: number): number {
  const d = Math.hypot(x - 3.4, z + 1.2) // distance from the dinosaur's circle
  const flat = smoothstep(5.5, 13, d) // flat arena in the middle
  const rolling =
    0.45 * Math.sin(x * 0.33 + 0.4) * Math.cos(z * 0.27 - 1.1) +
    0.22 * Math.sin(x * 0.91 + 1.3) * Math.sin(z * 0.73 + 0.2) +
    0.1 * Math.sin(x * 2.1 - z * 1.7)
  const rim = d > 16 ? (d - 16) * (d - 16) * 0.012 : 0 // far hills
  return rolling * flat + rim * (0.6 + 0.4 * Math.sin(x * 0.2) * Math.cos(z * 0.17))
}

export function smoothstep(a: number, b: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
