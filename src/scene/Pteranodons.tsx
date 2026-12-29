import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js'
import { DRACO, prepareModel } from './assets'

export const PTERA_URL = '/models/pteranodon.glb'

interface Orbit {
  cx: number
  cz: number
  radius: number
  height: number
  speed: number
  phase: number
  scale: number
}

const ORBITS: Orbit[] = [
  { cx: 14, cz: -30, radius: 34, height: 24, speed: 0.032, phase: 0.4, scale: 1 },
  { cx: 6, cz: -36, radius: 42, height: 31, speed: 0.026, phase: 2.9, scale: 1.15 },
  { cx: 22, cz: -24, radius: 26, height: 19, speed: 0.04, phase: 4.6, scale: 0.9 },
]

/** Radians added so the model flies nose-first along its circle. */
const FORWARD_FIX = 0

const next = new THREE.Vector3()

function Flyer({ source, clips, orbit, animate }: { source: THREE.Object3D; clips: THREE.AnimationClip[]; orbit: Orbit; animate: boolean }) {
  const ref = useRef<THREE.Group>(null)
  const clone = useMemo(() => SkeletonUtils.clone(source), [source])
  const { actions, names } = useAnimations(clips, ref)

  useEffect(() => {
    const name = names.find((n) => /^fly/i.test(n)) ?? names.find((n) => /glide/i.test(n)) ?? names[0]
    const a = name ? actions[name] : null
    if (!a) return
    a.reset().play()
    a.time = orbit.phase % Math.max(0.1, a.getClip().duration)
    return () => {
      a.stop()
    }
  }, [actions, names, orbit.phase])

  useFrame((state) => {
    const g = ref.current
    if (!g) return
    const t = (animate ? state.clock.elapsedTime : 0) * orbit.speed + orbit.phase
    const bob = Math.sin(t * 2.7) * 1.4
    g.position.set(orbit.cx + Math.cos(t) * orbit.radius, orbit.height + bob, orbit.cz + Math.sin(t) * orbit.radius)
    const t2 = t + 0.02
    next.set(orbit.cx + Math.cos(t2) * orbit.radius, orbit.height + Math.sin(t2 * 2.7) * 1.4, orbit.cz + Math.sin(t2) * orbit.radius)
    g.lookAt(next)
    g.rotateY(FORWARD_FIX)
    g.rotateZ(-0.22) // bank into the turn
  })

  return (
    <group ref={ref} scale={orbit.scale}>
      <primitive object={clone} />
    </group>
  )
}

/** Three Pteranodons gliding wide circles high over the valley. */
export function Pteranodons({ animate }: { animate: boolean }) {
  const { scene, animations } = useGLTF(PTERA_URL, DRACO)
  useEffect(() => prepareModel(scene, 0.9), [scene])
  return (
    <>
      {ORBITS.map((o, i) => (
        <Flyer key={i} source={scene} clips={animations} orbit={o} animate={animate} />
      ))}
    </>
  )
}

useGLTF.preload(PTERA_URL, DRACO)
