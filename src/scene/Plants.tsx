import { useEffect, useMemo } from 'react'
import { Clone, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { DRACO, prepareModel } from './assets'
import { ANIMALS, STATIONS } from './tour'

export const FERN_URL = '/models/fern_02.glb'
export const SHRUB_URL = '/models/shrub_02.glb'

/** Small deterministic PRNG so the undergrowth is identical on every visit. */
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface Spot {
  position: [number, number, number]
  rotation: number
  scale: number
}

const KEEP_OUT = [
  ...ANIMALS.map((a) => ({ p: new THREE.Vector3(a.position[0], 0, a.position[2]), r: a.clear })),
  ...STATIONS.map((s) => ({ p: new THREE.Vector3(s.camera.position[0], 0, s.camera.position[2]), r: 2.2 })),
]

function scatter(seed: number, count: number, minScale: number, maxScale: number): Spot[] {
  const rnd = mulberry32(seed)
  const out: Spot[] = []
  const p = new THREE.Vector3()
  let guard = 0
  while (out.length < count && guard++ < count * 40) {
    p.set(-26 + rnd() * 58, 0, -30 + rnd() * 42)
    if (KEEP_OUT.some((k) => p.distanceTo(k.p) < k.r)) continue
    out.push({ position: [p.x, 0, p.z], rotation: rnd() * Math.PI * 2, scale: minScale + rnd() * (maxScale - minScale) })
  }
  return out
}

/** Scanned ferns and shrubs scattered over the floor, kept clear of the animals and the camera spots. */
export function Plants() {
  const fern = useGLTF(FERN_URL, DRACO)
  const shrub = useGLTF(SHRUB_URL, DRACO)
  useEffect(() => {
    prepareModel(fern.scene, 0.8)
    prepareModel(shrub.scene, 0.8)
  }, [fern.scene, shrub.scene])
  const ferns = useMemo(() => scatter(11, 110, 1.0, 2.2), [])
  const shrubs = useMemo(() => scatter(23, 34, 1.0, 1.8), [])
  return (
    <group>
      {ferns.map((s, i) => (
        <Clone key={`f${i}`} object={fern.scene} position={s.position} rotation-y={s.rotation} scale={s.scale} />
      ))}
      {shrubs.map((s, i) => (
        <Clone key={`s${i}`} object={shrub.scene} position={s.position} rotation-y={s.rotation} scale={s.scale} />
      ))}
    </group>
  )
}

useGLTF.preload(FERN_URL, DRACO)
useGLTF.preload(SHRUB_URL, DRACO)
