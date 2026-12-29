import { useEffect, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html, useCursor, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { DRACO, prepareModel } from './assets'
import { ANIMALS, STATIONS, type Animal } from './tour'
import { projects } from '../content'

interface CreatureProps {
  animal: Animal
  animate: boolean
  index: number
  onPick?: (id: Animal['id']) => void
  /** the animal already in frame: no hover label on it */
  active?: boolean
}

function captionFor(animal: Animal): string {
  const st = STATIONS.find((s) => s.animal === animal.id)
  const project = st?.projectId ? projects.find((p) => p.id === st.projectId) : undefined
  return project ? `${animal.label} · ${project.name}` : animal.label
}

/**
 * One scanned-quality animal. It only breathes: a slow vertical scale pulse at the rate a
 * large animal actually breathes. Everything else that moves is the camera.
 * An invisible box the size of the animal takes the clicks, so the 800k-triangle mesh is
 * never raycast.
 */
function Creature({ animal, animate, index, onPick, active }: CreatureProps) {
  const ref = useRef<THREE.Group>(null)
  const { scene } = useGLTF(animal.url, DRACO)
  const [hover, setHover] = useState(false)
  useCursor(hover)
  useEffect(() => prepareModel(scene, 0.9, animal.tint), [scene, animal.tint])
  useFrame((state) => {
    const g = ref.current
    if (!g || !animate) return
    const t = state.clock.elapsedTime + index * 1.7
    const breath = 1 + animal.breath.amp * (0.5 + 0.5 * Math.sin((t * Math.PI * 2) / animal.breath.period))
    g.scale.set(1, breath, 1 + animal.breath.amp * 0.4 * Math.sin((t * Math.PI * 2) / animal.breath.period + 0.6))
  })
  const [w, h, l] = animal.size
  const pick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    onPick?.(animal.id)
  }
  return (
    <group ref={ref} position={animal.position} rotation-y={animal.heading}>
      <primitive object={scene} />
      <mesh
        position={[0, h / 2, 0]}
        onClick={pick}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHover(true)
        }}
        onPointerOut={() => setHover(false)}
      >
        <boxGeometry args={[w * 1.4, h, l]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
      {hover && !active && (
        <Html position={[0, h + h * 0.08, 0]} center zIndexRange={[5, 0]} className="dino-label" style={{ pointerEvents: 'none' }}>
          <span>{captionFor(animal)}</span>
          <small>click to open</small>
        </Html>
      )}
    </group>
  )
}

/** The four animals of the valley, one per project. Click one to open its project. */
export function Cast({ animate, onPick, station }: { animate: boolean; onPick?: (id: Animal['id']) => void; station: number }) {
  const current = STATIONS[station]?.animal ?? null
  return (
    <>
      {ANIMALS.map((a, i) => (
        <Creature key={a.id} animal={a} animate={animate} index={i} onPick={onPick} active={a.id === current} />
      ))}
    </>
  )
}

for (const a of ANIMALS) useGLTF.preload(a.url, DRACO)
