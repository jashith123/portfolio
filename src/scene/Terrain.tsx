import { useMemo } from 'react'
import * as THREE from 'three'
import { groundHeight } from './rng'

const SIZE = 90
const SEGS = 96

export function Terrain() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(SIZE, SIZE, SEGS, SEGS)
    g.rotateX(-Math.PI / 2)
    const pos = g.attributes.position as THREE.BufferAttribute
    const colors = new Float32Array(pos.count * 3)
    const moss = new THREE.Color('#2f4a2b')
    const dark = new THREE.Color('#1b2a1c')
    const earth = new THREE.Color('#4a3a28')
    const high = new THREE.Color('#5c6b4a')
    const c = new THREE.Color()
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const y = groundHeight(x, z)
      pos.setY(i, y)
      // colour by height with a little pseudo-random speckle
      const speck = (Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1
      if (y > 1.8) c.copy(high).lerp(earth, Math.min(1, (y - 1.8) / 4))
      else if (y > 0.5) c.copy(moss).lerp(high, (y - 0.5) / 1.3)
      else c.copy(dark).lerp(moss, Math.max(0, y + 0.4) / 0.9)
      c.offsetHSL(0, 0, (speck - 0.5) * 0.04)
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    g.computeVertexNormals()
    return g
  }, [])

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors flatShading roughness={1} metalness={0} />
    </mesh>
  )
}

/** A still pool near the arena: a flat, slightly reflective disc. */
export function Pond() {
  return (
    <mesh position={[-5.5, 0.03, 3.2]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[2.3, 24]} />
      <meshStandardMaterial color="#17323a" roughness={0.15} metalness={0.4} transparent opacity={0.9} />
    </mesh>
  )
}
