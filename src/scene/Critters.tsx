import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { groundHeight } from './rng'

function Mat({ color }: { color: string }) {
  return <meshStandardMaterial color={color} flatShading roughness={0.9} />
}

/** A sauropod grazing in the distance. Mostly a silhouette thanks to the fog. */
export function Sauropod({ animate, position = [-11, 0, -17] as [number, number, number] }: { animate: boolean; position?: [number, number, number] }) {
  const neck = useRef<THREE.Group>(null)
  const tail = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (!animate) return
    const t = clock.getElapsedTime()
    if (neck.current) neck.current.rotation.x = -0.95 + Math.sin(t * 0.35) * 0.22
    if (tail.current) tail.current.rotation.y = Math.sin(t * 0.5) * 0.18
  })
  const y = groundHeight(position[0], position[2])
  const color = '#4a6b45'
  return (
    <group position={[position[0], y, position[2]]} rotation={[0, 0.6, 0]} scale={2.1}>
      <mesh position={[0, 1.6, 0]} scale={[1, 0.85, 1.55]} castShadow>
        <sphereGeometry args={[0.8, 8, 7]} />
        <Mat color={color} />
      </mesh>
      {[[0.45, 0.75], [-0.45, 0.75], [0.45, -0.75], [-0.45, -0.75]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.7, z]} castShadow>
          <cylinderGeometry args={[0.18, 0.22, 1.5, 6]} />
          <Mat color={color} />
        </mesh>
      ))}
      <group ref={neck} position={[0, 2.0, 1.1]} rotation={[-0.95, 0, 0]}>
        <mesh position={[0, 1.2, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.3, 2.5, 6]} />
          <Mat color={color} />
        </mesh>
        <mesh position={[0, 2.5, 0.15]} rotation={[0.9, 0, 0]} castShadow>
          <boxGeometry args={[0.3, 0.26, 0.6]} />
          <Mat color={color} />
        </mesh>
      </group>
      <group ref={tail} position={[0, 1.7, -1.1]}>
        <mesh position={[0, -0.15, -1.1]} rotation={[-0.25, 0, 0]} castShadow>
          <coneGeometry args={[0.32, 2.6, 6]} />
          <Mat color={color} />
        </mesh>
      </group>
    </group>
  )
}

/** Pterosaurs circling overhead, wings flapping. */
export function Pterosaurs({ animate, count = 3 }: { animate: boolean; count?: number }) {
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => (
        <Pterosaur key={i} animate={animate} index={i} />
      ))}
    </group>
  )
}

function Pterosaur({ animate, index }: { animate: boolean; index: number }) {
  const root = useRef<THREE.Group>(null)
  const lw = useRef<THREE.Mesh>(null)
  const rw = useRef<THREE.Mesh>(null)
  const radius = 11 + index * 3.5
  const height = 7.5 + index * 1.4
  const phase = (index / 3) * Math.PI * 2
  const dir = index % 2 === 0 ? 1 : -1
  useFrame(({ clock }) => {
    if (!animate || !root.current) return
    const t = clock.getElapsedTime()
    const a = dir * t * (0.16 - index * 0.02) + phase
    root.current.position.set(Math.cos(a) * radius - 2, height + Math.sin(t * 0.7 + index) * 0.6, Math.sin(a) * radius - 8)
    root.current.rotation.y = -a + (dir > 0 ? 0 : Math.PI)
    root.current.rotation.z = dir * 0.25
    const flap = Math.sin(t * 3.2 + index * 1.7) * 0.6
    if (lw.current) lw.current.rotation.z = flap
    if (rw.current) rw.current.rotation.z = -flap
  })
  const color = '#2b2b33'
  return (
    <group ref={root} position={[Math.cos(phase) * radius - 2, height, Math.sin(phase) * radius - 8]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.16, 1.4, 5]} />
        <Mat color={color} />
      </mesh>
      <mesh position={[0, 0.05, 0.85]} rotation={[Math.PI / 2 + 0.3, 0, 0]}>
        <coneGeometry args={[0.07, 0.7, 4]} />
        <Mat color={color} />
      </mesh>
      <mesh ref={lw} position={[0.05, 0, 0]}>
        <boxGeometry args={[2.2, 0.03, 0.7]} />
        <meshStandardMaterial color={color} flatShading roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={rw} position={[-0.05, 0, 0]}>
        <boxGeometry args={[2.2, 0.03, 0.7]} />
        <meshStandardMaterial color={color} flatShading roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
