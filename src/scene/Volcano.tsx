import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mulberry32 } from './rng'

const POS: [number, number, number] = [-19, 0, -26]

/** A smoking volcano on the horizon with a warm glow that lights the scene from the left. */
export function Volcano({ animate }: { animate: boolean }) {
  const light = useRef<THREE.PointLight>(null)
  const smoke = useRef<THREE.Points>(null)
  const embers = useRef<THREE.Points>(null)

  const smokeGeo = useMemo(() => {
    const rnd = mulberry32(7)
    const n = 90
    const pos = new Float32Array(n * 3)
    const seed = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (rnd() - 0.5) * 2
      pos[i * 3 + 1] = rnd() * 10
      pos[i * 3 + 2] = (rnd() - 0.5) * 2
      seed[i] = rnd()
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('seed', new THREE.BufferAttribute(seed, 1))
    return g
  }, [])

  const emberGeo = useMemo(() => {
    const rnd = mulberry32(9)
    const n = 40
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (rnd() - 0.5) * 1.5
      pos[i * 3 + 1] = rnd() * 4
      pos[i * 3 + 2] = (rnd() - 0.5) * 1.5
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])

  useFrame(({ clock }, dt) => {
    if (!animate) return
    const t = clock.getElapsedTime()
    if (light.current) light.current.intensity = 60 + Math.sin(t * 2.3) * 12 + Math.sin(t * 7.1) * 6
    const step = Math.min(dt, 0.05)
    if (smoke.current) {
      const p = smoke.current.geometry.attributes.position as THREE.BufferAttribute
      const s = smoke.current.geometry.attributes.seed as THREE.BufferAttribute
      for (let i = 0; i < p.count; i++) {
        let y = p.getY(i) + step * (0.9 + s.getX(i) * 0.7)
        let x = p.getX(i) + step * (0.25 + Math.sin(t * 0.5 + i) * 0.1)
        if (y > 10) {
          y = 0
          x = (s.getX(i) - 0.5) * 1.5
        }
        p.setXYZ(i, x, y, p.getZ(i))
      }
      p.needsUpdate = true
    }
    if (embers.current) {
      const p = embers.current.geometry.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < p.count; i++) {
        let y = p.getY(i) + step * (1.5 + (i % 5) * 0.3)
        if (y > 4) y = 0
        p.setY(i, y)
      }
      p.needsUpdate = true
    }
  })

  return (
    <group position={POS}>
      <mesh position={[0, 4.5, 0]} castShadow>
        <coneGeometry args={[8.5, 9.5, 9, 1, true]} />
        <meshStandardMaterial color="#3a3230" flatShading roughness={1} side={THREE.DoubleSide} />
      </mesh>
      {/* crater rim + lava */}
      <mesh position={[0, 9.1, 0]}>
        <cylinderGeometry args={[1.6, 2.1, 0.5, 9]} />
        <meshStandardMaterial color="#2d2624" flatShading roughness={1} />
      </mesh>
      <mesh position={[0, 9.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.5, 9]} />
        <meshStandardMaterial color="#ff6a1a" emissive="#ff4d00" emissiveIntensity={2.5} />
      </mesh>
      {/* lava streaks down the slope */}
      {[0.4, 2.2, 4.1].map((a, i) => (
        <mesh key={i} position={[Math.cos(a) * 3.2, 6.6 - i * 0.3, Math.sin(a) * 3.2]} rotation={[0, -a + Math.PI / 2, -0.84]}>
          <boxGeometry args={[0.25, 3.2 + i, 0.08]} />
          <meshStandardMaterial color="#ff7a2a" emissive="#ff3b00" emissiveIntensity={1.6} />
        </mesh>
      ))}
      <pointLight ref={light} position={[0, 10.5, 0]} color="#ff7a1f" intensity={60} distance={70} decay={1.6} />
      <points ref={smoke} geometry={smokeGeo} position={[0, 9.4, 0]}>
        <pointsMaterial color="#8a8078" size={1.6} transparent opacity={0.32} depthWrite={false} sizeAttenuation />
      </points>
      <points ref={embers} geometry={emberGeo} position={[0, 9.4, 0]}>
        <pointsMaterial color="#ffb347" size={0.28} transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>
    </group>
  )
}

/** Drifting fireflies in the foreground. */
export function Fireflies({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const geo = useMemo(() => {
    const rnd = mulberry32(99)
    const n = 70
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (rnd() - 0.5) * 24
      pos[i * 3 + 1] = 0.4 + rnd() * 3.2
      pos[i * 3 + 2] = (rnd() - 0.5) * 20 - 2
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.userData.base = pos.slice()
    return g
  }, [])
  useFrame(({ clock }) => {
    if (!animate || !ref.current) return
    const t = clock.getElapsedTime()
    const p = ref.current.geometry.attributes.position as THREE.BufferAttribute
    const base = ref.current.geometry.userData.base as Float32Array
    for (let i = 0; i < p.count; i++) {
      p.setXYZ(
        i,
        base[i * 3] + Math.sin(t * 0.6 + i) * 0.6,
        base[i * 3 + 1] + Math.sin(t * 0.9 + i * 1.3) * 0.35,
        base[i * 3 + 2] + Math.cos(t * 0.5 + i * 0.7) * 0.6,
      )
    }
    p.needsUpdate = true
    const m = ref.current.material as THREE.PointsMaterial
    m.opacity = 0.65 + Math.sin(t * 2.0) * 0.2
  })
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#d8ff7a" size={0.09} transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  )
}
