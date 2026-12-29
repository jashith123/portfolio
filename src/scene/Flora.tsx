import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { groundHeight, mulberry32 } from './rng'

const dummy = new THREE.Object3D()

interface Placement {
  x: number
  z: number
  y: number
  s: number
  r: number
}

function scatter(seed: number, count: number, rMin: number, rMax: number, keepOut = 7.5): Placement[] {
  const rnd = mulberry32(seed)
  const out: Placement[] = []
  let guard = 0
  while (out.length < count && guard++ < count * 20) {
    const a = rnd() * Math.PI * 2
    const r = rMin + Math.sqrt(rnd()) * (rMax - rMin)
    const x = Math.cos(a) * r
    const z = Math.sin(a) * r
    if (Math.hypot(x - 3.4, z + 1.2) < keepOut) continue // the dinosaur's arena
    if (z > 7 && Math.abs(x) < 9) continue // keep the camera's foreground clear
    if (Math.hypot(x + 5.5, z - 3.2) < 3.2) continue // the pond
    out.push({ x, z, y: groundHeight(x, z), s: 0.7 + rnd() * 0.8, r: rnd() * Math.PI * 2 })
  }
  return out
}

function useInstances(ref: React.RefObject<THREE.InstancedMesh | null>, items: Placement[], fit: (p: Placement, o: THREE.Object3D) => void) {
  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    items.forEach((p, i) => {
      dummy.position.set(0, 0, 0)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(1, 1, 1)
      fit(p, dummy)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    })
    m.instanceMatrix.needsUpdate = true
    m.computeBoundingSphere()
  }, [ref, items, fit])
}

/** Conifers: a trunk and three stacked cones, as instanced meshes. */
export function Conifers() {
  const items = useMemo(() => scatter(11, 70, 9, 34), [])
  const trunk = useRef<THREE.InstancedMesh>(null)
  const c1 = useRef<THREE.InstancedMesh>(null)
  const c2 = useRef<THREE.InstancedMesh>(null)
  const c3 = useRef<THREE.InstancedMesh>(null)
  useInstances(trunk, items, (p, o) => { o.position.set(p.x, p.y + 0.9 * p.s, p.z); o.scale.setScalar(p.s) })
  useInstances(c1, items, (p, o) => { o.position.set(p.x, p.y + 2.0 * p.s, p.z); o.rotation.y = p.r; o.scale.setScalar(p.s) })
  useInstances(c2, items, (p, o) => { o.position.set(p.x, p.y + 3.1 * p.s, p.z); o.rotation.y = p.r + 0.4; o.scale.setScalar(p.s * 0.8) })
  useInstances(c3, items, (p, o) => { o.position.set(p.x, p.y + 4.0 * p.s, p.z); o.rotation.y = p.r + 0.8; o.scale.setScalar(p.s * 0.6) })
  const n = items.length
  return (
    <group>
      <instancedMesh ref={trunk} args={[undefined, undefined, n]} castShadow>
        <cylinderGeometry args={[0.14, 0.22, 1.9, 6]} />
        <meshStandardMaterial color="#3b2a1d" flatShading roughness={1} />
      </instancedMesh>
      <instancedMesh ref={c1} args={[undefined, undefined, n]} castShadow>
        <coneGeometry args={[1.25, 2.2, 7]} />
        <meshStandardMaterial color="#1f4a2e" flatShading roughness={1} />
      </instancedMesh>
      <instancedMesh ref={c2} args={[undefined, undefined, n]} castShadow>
        <coneGeometry args={[1.25, 2.2, 7]} />
        <meshStandardMaterial color="#25573a" flatShading roughness={1} />
      </instancedMesh>
      <instancedMesh ref={c3} args={[undefined, undefined, n]} castShadow>
        <coneGeometry args={[1.25, 2.2, 7]} />
        <meshStandardMaterial color="#2e6a46" flatShading roughness={1} />
      </instancedMesh>
    </group>
  )
}

/** Palms: a leaning trunk with a crown of flat leaves. Built as plain meshes; there are few. */
export function Palms() {
  const items = useMemo(() => scatter(23, 10, 8.5, 20), [])
  return (
    <group>
      {items.map((p, i) => (
        <group key={i} position={[p.x, p.y, p.z]} rotation={[0, p.r, 0]} scale={p.s * 1.1}>
          <mesh position={[0.25, 1.9, 0]} rotation={[0, 0, -0.14]} castShadow>
            <cylinderGeometry args={[0.1, 0.2, 3.8, 6]} />
            <meshStandardMaterial color="#5a4330" flatShading roughness={1} />
          </mesh>
          <group position={[0.5, 3.7, 0]}>
            {Array.from({ length: 7 }).map((_, k) => (
              // each leaf hangs from the crown: rotate the group, offset the mesh along its length
              <group key={k} rotation={[0, (k / 7) * Math.PI * 2, 0]}>
                <mesh rotation={[-0.5, 0, 0]} position={[0, 0.25, 0.85]} castShadow>
                  <boxGeometry args={[0.3, 0.04, 1.9]} />
                  <meshStandardMaterial color="#3f8a4c" flatShading roughness={0.9} />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      ))}
    </group>
  )
}

/** Ferns and low shrubs close to the arena. */
export function Ferns() {
  const items = useMemo(() => scatter(37, 90, 6.5, 24, 6.2), [])
  const ref = useRef<THREE.InstancedMesh>(null)
  useInstances(ref, items, (p, o) => {
    o.position.set(p.x, p.y + 0.25 * p.s, p.z)
    o.rotation.y = p.r
    o.scale.set(p.s * 0.9, p.s * 0.55, p.s * 0.9)
  })
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} receiveShadow>
      <icosahedronGeometry args={[0.6, 0]} />
      <meshStandardMaterial color="#3d7a3a" flatShading roughness={1} />
    </instancedMesh>
  )
}

/** Boulders. */
export function Rocks() {
  const items = useMemo(() => scatter(53, 34, 7, 30, 6.8), [])
  const ref = useRef<THREE.InstancedMesh>(null)
  useInstances(ref, items, (p, o) => {
    o.position.set(p.x, p.y + 0.15 * p.s, p.z)
    o.rotation.set(p.r, p.r * 1.7, p.r * 0.3)
    o.scale.set(p.s * 0.7, p.s * 0.45, p.s * 0.6)
  })
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} castShadow receiveShadow>
      <dodecahedronGeometry args={[0.7, 0]} />
      <meshStandardMaterial color="#5e5a52" flatShading roughness={1} />
    </instancedMesh>
  )
}

/** A few bleached bones and a ribcage near the pond, because it is a dinosaur portfolio. */
export function Bones() {
  return (
    <group position={[-2.6, 0.02, 5.6]} rotation={[0, 0.5, 0]}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[i * 0.55 - 0.8, 0.45 - i * 0.03, 0]} rotation={[0, 0, 0]} castShadow>
          <torusGeometry args={[0.55 - i * 0.07, 0.05, 6, 14, Math.PI]} />
          <meshStandardMaterial color="#d9cfb4" flatShading roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[-1.5, 0.08, 0.4]} rotation={[0, 0.9, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.06, 1.1, 2, 6]} />
        <meshStandardMaterial color="#d9cfb4" flatShading roughness={0.9} />
      </mesh>
    </group>
  )
}
