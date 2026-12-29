import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { ARENA } from './rng'

const BASE = new THREE.Vector3(0, 2.7, 10.5)
const LOOK = new THREE.Vector3(1.6, 1.5, 0)

/** Gentle parallax: the camera leans with the pointer and lifts as the page scrolls. */
export function CameraRig({ animate }: { animate: boolean }) {
  const { camera, size } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  const scroll = useRef(0)
  const target = useRef(new THREE.Vector3().copy(BASE))
  const look = useRef(new THREE.Vector3().copy(LOOK))

  useEffect(() => {
    camera.position.copy(BASE)
    camera.lookAt(LOOK)
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onScroll = () => {
      scroll.current = Math.min(1, window.scrollY / Math.max(1, window.innerHeight))
    }
    onScroll()
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [camera])

  useFrame((_, dt) => {
    if (!animate) return
    const px = pointer.current.x
    const py = pointer.current.y
    const s = scroll.current
    // narrow screens: swing the camera towards the dinosaur's arena and pull back a little
    const aspect = size.width / Math.max(1, size.height)
    const n = Math.min(1, Math.max(0, (1.6 - aspect) / 0.9))
    const bx = BASE.x + (ARENA.cx - BASE.x) * n
    const lx = LOOK.x + (ARENA.cx - LOOK.x) * n
    const bz = BASE.z + 4.5 * n
    // widen the lens on phones so the whole walking circle fits the narrow frame
    const cam = camera as THREE.PerspectiveCamera
    const fov = 42 + 26 * n
    if (cam.isPerspectiveCamera && Math.abs(cam.fov - fov) > 0.1) {
      cam.fov = fov
      cam.updateProjectionMatrix()
    }
    // ...and aim lower so the dinosaur sits in the upper half, above the hero text
    target.current.set(bx + px * 1.1, BASE.y - 0.9 * n - py * 0.5 + s * 2.6, bz + s * 2.2)
    look.current.set(lx + px * 0.6, LOOK.y - 1.9 * n - py * 0.3 - s * 0.6, LOOK.z)
    const k = 1 - Math.exp(-dt * 3)
    camera.position.lerp(target.current, k)
    camera.lookAt(look.current)
  })
  return null
}
