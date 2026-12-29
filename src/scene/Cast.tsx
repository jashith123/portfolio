import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { DRACO, prepareModel } from './assets'
import { ANIMALS, type Animal } from './tour'

/**
 * One scanned-quality animal. It only breathes: a slow vertical scale pulse at the rate a
 * large animal actually breathes. Everything else that moves is the camera.
 */
function Creature({ animal, animate, index }: { animal: Animal; animate: boolean; index: number }) {
  const ref = useRef<THREE.Group>(null)
  const { scene } = useGLTF(animal.url, DRACO)
  useEffect(() => prepareModel(scene, 0.9), [scene])
  useFrame((state) => {
    const g = ref.current
    if (!g || !animate) return
    const t = state.clock.elapsedTime + index * 1.7
    const breath = 1 + animal.breath.amp * (0.5 + 0.5 * Math.sin((t * Math.PI * 2) / animal.breath.period))
    g.scale.set(1, breath, 1 + animal.breath.amp * 0.4 * Math.sin((t * Math.PI * 2) / animal.breath.period + 0.6))
  })
  return (
    <group ref={ref} position={animal.position} rotation-y={animal.heading}>
      <primitive object={scene} />
    </group>
  )
}

/** The four animals of the valley, one per project. */
export function Cast({ animate }: { animate: boolean }) {
  return (
    <>
      {ANIMALS.map((a, i) => (
        <Creature key={a.id} animal={a} animate={animate} index={i} />
      ))}
    </>
  )
}

for (const a of ANIMALS) useGLTF.preload(a.url, DRACO)
