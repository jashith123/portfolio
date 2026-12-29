import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
/**
 * A stylised low-poly Tyrannosaurus built entirely from primitives, with a walk cycle.
 * It walks around a circle so the loop never jumps.
 */
import { ARENA } from './rng'

interface DinoProps {
  animate: boolean
  speed?: number
}

const skin = '#7cb25c'
const belly = '#cfd99a'
const dark = '#4a7a3e'
const claw = '#e9e2c8'

function Mat({ color = skin }: { color?: string }) {
  return <meshStandardMaterial color={color} flatShading roughness={0.85} metalness={0.02} />
}

function Leg({ side, thigh, shin, foot }: { side: 1 | -1; thigh: React.RefObject<THREE.Group | null>; shin: React.RefObject<THREE.Group | null>; foot: React.RefObject<THREE.Group | null> }) {
  return (
    <group ref={thigh} position={[side * 0.48, 1.3, -0.05]}>
      <mesh position={[0, -0.32, 0.02]} castShadow>
        <sphereGeometry args={[0.36, 7, 6]} />
        <Mat />
      </mesh>
      <mesh position={[0, -0.35, 0]} scale={[0.75, 1.45, 0.9]} castShadow>
        <sphereGeometry args={[0.3, 7, 6]} />
        <Mat />
      </mesh>
      <group ref={shin} position={[0, -0.78, 0.05]}>
        <mesh position={[0, -0.36, -0.08]} rotation={[0.25, 0, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.17, 0.78, 6]} />
          <Mat />
        </mesh>
        <group ref={foot} position={[0, -0.72, -0.15]}>
          <mesh position={[0, 0.02, 0.1]} castShadow>
            <boxGeometry args={[0.32, 0.14, 0.5]} />
            <Mat color={dark} />
          </mesh>
          {[-0.12, 0, 0.12].map((x, i) => (
            <mesh key={i} position={[x, 0.0, 0.42]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <coneGeometry args={[0.06, 0.22, 5]} />
              <Mat color={claw} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

export function Dino({ animate, speed = 1 }: DinoProps) {
  const root = useRef<THREE.Group>(null)
  const body = useRef<THREE.Group>(null)
  const neck = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const jaw = useRef<THREE.Group>(null)
  const tail = useRef<THREE.Group[]>([])
  const lThigh = useRef<THREE.Group>(null)
  const rThigh = useRef<THREE.Group>(null)
  const lShin = useRef<THREE.Group>(null)
  const rShin = useRef<THREE.Group>(null)
  const lFoot = useRef<THREE.Group>(null)
  const rFoot = useRef<THREE.Group>(null)

  const tailSegs = useMemo(() => [0.42, 0.36, 0.3, 0.24, 0.18, 0.12, 0.07], [])

  useFrame(({ clock }) => {
    if (!animate || !root.current) return
    const t = clock.getElapsedTime() * speed
    // path: a circle, heading along the tangent
    const w = 0.11 // angular velocity
    const a = -t * w + Math.PI * 0.35
    root.current.position.set(ARENA.cx + Math.cos(a) * ARENA.r, 0, ARENA.cz + Math.sin(a) * ARENA.r)
    root.current.rotation.y = -a - Math.PI // forward is +z in local space; clockwise orbit

    // walk cycle
    const stride = t * 3.1
    const bob = Math.abs(Math.sin(stride)) * 0.07
    if (body.current) {
      body.current.position.y = bob
      body.current.rotation.z = Math.sin(stride) * 0.035
      body.current.rotation.x = -0.04 + Math.sin(stride * 2) * 0.012
    }
    const swing = (phase: number) => Math.sin(phase)
    const legs: [React.RefObject<THREE.Group | null>, React.RefObject<THREE.Group | null>, React.RefObject<THREE.Group | null>, number][] = [
      [lThigh, lShin, lFoot, 0],
      [rThigh, rShin, rFoot, Math.PI],
    ]
    for (const [th, sh, ft, off] of legs) {
      const p = stride + off
      const s = swing(p)
      if (th.current) th.current.rotation.x = s * 0.55
      // bend the knee while the leg swings forward (negative half), straighten when planted
      const lift = Math.max(0, Math.cos(p + Math.PI / 2))
      if (sh.current) sh.current.rotation.x = -lift * 0.9 - 0.15
      if (ft.current) ft.current.rotation.x = lift * 0.6 + 0.15 - s * 0.2
    }
    // tail sway: each segment lags behind the previous one
    tail.current.forEach((seg, i) => {
      if (seg) seg.rotation.y = Math.sin(stride * 0.5 - i * 0.55) * 0.14
    })
    if (neck.current) neck.current.rotation.x = -0.55 + Math.sin(stride * 2 + 0.6) * 0.05
    if (head.current) {
      head.current.rotation.y = Math.sin(t * 0.7) * 0.18
      head.current.rotation.x = Math.sin(t * 1.3) * 0.06
    }
    if (jaw.current) {
      // an occasional yawn / roar: mostly closed, opens for ~1.5 s every ~9 s
      const cycle = (t % 9) / 9
      const open = cycle > 0.78 && cycle < 0.95 ? Math.sin(((cycle - 0.78) / 0.17) * Math.PI) : 0
      jaw.current.rotation.x = open * 0.55
    }
  })

  // static pose for reduced motion: place it mid-arena facing the camera-left
  const startA = Math.PI * 0.35
  const startPos: [number, number, number] = [ARENA.cx + Math.cos(startA) * ARENA.r, 0, ARENA.cz + Math.sin(startA) * ARENA.r]

  return (
    <group ref={root} position={startPos} rotation={[0, -startA - Math.PI, 0]}>
      <group ref={body}>
        {/* hips + torso */}
        <mesh position={[0, 1.45, -0.1]} scale={[1, 0.95, 1.15]} castShadow>
          <sphereGeometry args={[0.62, 8, 7]} />
          <Mat />
        </mesh>
        <mesh position={[0, 1.62, 0.55]} rotation={[-0.35, 0, 0]} scale={[0.86, 0.9, 1.3]} castShadow>
          <sphereGeometry args={[0.58, 8, 7]} />
          <Mat />
        </mesh>
        <mesh position={[0, 1.3, 0.45]} rotation={[-0.3, 0, 0]} scale={[0.6, 0.55, 1.0]}>
          <sphereGeometry args={[0.56, 8, 7]} />
          <Mat color={belly} />
        </mesh>
        {/* back ridge */}
        {[-0.5, -0.2, 0.1, 0.4].map((z, i) => (
          <mesh key={i} position={[0, 2.0 - Math.abs(z) * 0.3, z]} rotation={[0, 0, 0]} castShadow>
            <coneGeometry args={[0.08, 0.2, 4]} />
            <Mat color={dark} />
          </mesh>
        ))}
        {/* tiny arms */}
        {[1, -1].map((side) => (
          <group key={side} position={[side * 0.42, 1.55, 1.0]} rotation={[-0.9, 0, side * 0.3]}>
            <mesh position={[0, -0.22, 0]} castShadow>
              <cylinderGeometry args={[0.06, 0.08, 0.45, 5]} />
              <Mat />
            </mesh>
            <mesh position={[0, -0.47, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
              <coneGeometry args={[0.04, 0.14, 4]} />
              <Mat color={claw} />
            </mesh>
          </group>
        ))}
        {/* neck + head */}
        <group ref={neck} position={[0, 1.95, 1.0]} rotation={[-0.55, 0, 0]}>
          <mesh position={[0, 0.35, 0]} castShadow>
            <cylinderGeometry args={[0.26, 0.36, 0.8, 7]} />
            <Mat />
          </mesh>
          <group ref={head} position={[0, 0.75, 0.05]}>
            <mesh position={[0, 0.1, 0.25]} rotation={[0.45, 0, 0]} castShadow>
              <boxGeometry args={[0.5, 0.46, 0.7]} />
              <Mat />
            </mesh>
            {/* snout */}
            <mesh position={[0, 0.0, 0.75]} rotation={[0.45, 0, 0]} castShadow>
              <boxGeometry args={[0.4, 0.3, 0.62]} />
              <Mat />
            </mesh>
            {/* brow ridges */}
            {[1, -1].map((s) => (
              <mesh key={s} position={[s * 0.2, 0.3, 0.42]} rotation={[0.45, 0, 0]}>
                <boxGeometry args={[0.16, 0.08, 0.3]} />
                <Mat color={dark} />
              </mesh>
            ))}
            {/* eyes */}
            {[1, -1].map((s) => (
              <group key={s} position={[s * 0.24, 0.2, 0.5]}>
                <mesh>
                  <sphereGeometry args={[0.075, 8, 8]} />
                  <meshStandardMaterial color="#f4e9b0" emissive="#f4e9b0" emissiveIntensity={0.35} roughness={0.3} />
                </mesh>
                <mesh position={[s * 0.035, 0.0, 0.05]}>
                  <sphereGeometry args={[0.035, 6, 6]} />
                  <meshStandardMaterial color="#111" roughness={0.2} />
                </mesh>
              </group>
            ))}
            {/* upper teeth */}
            {[-0.14, -0.05, 0.05, 0.14].map((x, i) => (
              <mesh key={i} position={[x, -0.28, 0.72 + (i % 2) * 0.12]} rotation={[Math.PI + 0.45, 0, 0]}>
                <coneGeometry args={[0.025, 0.1, 4]} />
                <Mat color={claw} />
              </mesh>
            ))}
            {/* lower jaw, hinged */}
            <group ref={jaw} position={[0, -0.18, 0.2]}>
              <mesh position={[0, -0.12, 0.45]} rotation={[0.45, 0, 0]} castShadow>
                <boxGeometry args={[0.36, 0.16, 0.8]} />
                <Mat color={dark} />
              </mesh>
            </group>
          </group>
        </group>
        {/* tail: a chain of shrinking segments */}
        <group position={[0, 1.5, -0.65]}>
          {(() => {
            let node: React.ReactNode = null
            for (let i = tailSegs.length - 1; i >= 0; i--) {
              const r = tailSegs[i]
              const len = 0.5
              node = (
                <group
                  key={i}
                  ref={(el) => {
                    if (el) tail.current[i] = el
                  }}
                  position={i === 0 ? [0, 0, 0] : [0, -0.03, -len]}
                  rotation={[i === 0 ? 0.1 : 0.04, 0, 0]}
                >
                  <mesh position={[0, 0, -len / 2]} scale={[1, 0.9, len / r + 0.4]} castShadow>
                    <sphereGeometry args={[r, 7, 6]} />
                    <Mat />
                  </mesh>
                  {node}
                </group>
              )
            }
            return node
          })()}
        </group>
      </group>
      {/* legs are outside the bobbing body so the feet stay on the ground */}
      <Leg side={1} thigh={lThigh} shin={lShin} foot={lFoot} />
      <Leg side={-1} thigh={rThigh} shin={rShin} foot={rFoot} />
      {/* soft blob shadow helps when real shadows are off */}
      <mesh position={[0, 0.015, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.0, 16]} />
        <meshBasicMaterial color="#000" transparent opacity={0.25} />
      </mesh>
    </group>
  )
}
