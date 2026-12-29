import { useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

const MAPS = {
  map: '/textures/sand_diff.webp',
  normalMap: '/textures/sand_nor.webp',
  aoMap: '/textures/sand_arm.webp',
  roughnessMap: '/textures/sand_arm.webp',
}
const SIZE = 150
const REPEAT = 34

/** Radial fade so the scanned mud blends into the sky photo's ground far from the camera. */
function useRadialAlpha() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 512
    const ctx = c.getContext('2d')!
    const g = ctx.createRadialGradient(256, 256, 60, 256, 256, 256)
    g.addColorStop(0, '#fff')
    g.addColorStop(0.32, '#fff')
    g.addColorStop(0.5, '#000')
    g.addColorStop(1, '#000')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 512, 512)
    const tex = new THREE.CanvasTexture(c)
    tex.needsUpdate = true
    return tex
  }, [])
}

/** Scanned sandy gravel under the animals; it receives their shadows. */
export function Ground() {
  const tex = useTexture(MAPS)
  const alpha = useRadialAlpha()
  useMemo(() => {
    for (const t of Object.values(tex)) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(REPEAT, REPEAT)
      t.anisotropy = 8
    }
    tex.map.colorSpace = THREE.SRGBColorSpace
  }, [tex])
  return (
    <mesh rotation-x={-Math.PI / 2} position={[4, 0.005, -8]} receiveShadow>
      <planeGeometry args={[SIZE, SIZE, 1, 1]} />
      <meshStandardMaterial
        map={tex.map}
        normalMap={tex.normalMap}
        normalScale={new THREE.Vector2(0.9, 0.9)}
        aoMap={tex.aoMap}
        roughnessMap={tex.roughnessMap}
        roughness={1}
        metalness={0}
        alphaMap={alpha}
        transparent
        depthWrite={false}
        envMapIntensity={0.7}
      />
    </mesh>
  )
}

useTexture.preload(Object.values(MAPS))
