import { useEffect, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import { FOCUS, STATIONS } from './tour'

const BASE_FOV = 38
const EYE_MIN = 0.7
const WALK_SPEED = 4 // m/s with W A S D; shift doubles it

const forward = new THREE.Vector3()
const right = new THREE.Vector3()
const step = new THREE.Vector3()
const dir = new THREE.Vector3()
const side = new THREE.Vector3()
const targetPos = new THREE.Vector3()
const targetLook = new THREE.Vector3()
const UP = new THREE.Vector3(0, 1, 0)

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

interface Props {
  animate: boolean
  /** which tour station the camera is heading to */
  station: number
  /** free camera: orbit, zoom, keyboard walking */
  explore: boolean
}

/**
 * Tour camera: eases to each station's framing over a few seconds, then keeps pushing in
 * very slowly, with a few centimetres of pointer parallax. In explore mode OrbitControls
 * take over from wherever the camera is, and hand back when the visitor exits.
 */
export function CameraRig({ animate, station, explore }: Props) {
  const { camera, size, gl } = useThree()
  const controls = useRef<OrbitControlsImpl>(null)
  const keys = useRef(new Set<string>())
  const pointer = useRef({ x: 0, y: 0 })
  const pos = useRef(new THREE.Vector3(...STATIONS[0].camera.position))
  const look = useRef(new THREE.Vector3(...STATIONS[0].camera.look))
  const enteredAt = useRef(-1)
  const [coarse] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches)

  useEffect(() => {
    camera.position.copy(pos.current)
    camera.lookAt(look.current)
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [camera])

  useEffect(() => {
    enteredAt.current = -1
  }, [station])

  // explore hands over from the tour camera and back
  useEffect(() => {
    const c = controls.current
    if (!c) return
    if (explore) {
      c.target.copy(look.current)
      c.update()
    } else {
      pos.current.copy(camera.position)
      look.current.copy(c.target)
    }
  }, [explore, camera])

  useEffect(() => {
    if (!explore) {
      keys.current.clear()
      return
    }
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'].includes(k)) {
        keys.current.add(k)
        if (k.startsWith('arrow')) e.preventDefault()
      }
    }
    const up = (e: KeyboardEvent) => keys.current.delete(e.key.toLowerCase())
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [explore])

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const cam = camera as THREE.PerspectiveCamera
    const aspect = size.width / Math.max(1, size.height)
    const n = Math.min(1, Math.max(0, (1.6 - aspect) / 0.9))
    const fov = BASE_FOV + 20 * n
    if (cam.isPerspectiveCamera && Math.abs(cam.fov - fov) > 0.1) {
      cam.fov = fov
      cam.updateProjectionMatrix()
    }

    const c = controls.current
    if (explore && c) {
      const k = keys.current
      if (k.size) {
        camera.getWorldDirection(forward)
        forward.y = 0
        forward.normalize()
        right.crossVectors(forward, camera.up).normalize()
        step.set(0, 0, 0)
        if (k.has('w') || k.has('arrowup')) step.add(forward)
        if (k.has('s') || k.has('arrowdown')) step.sub(forward)
        if (k.has('d') || k.has('arrowright')) step.add(right)
        if (k.has('a') || k.has('arrowleft')) step.sub(right)
        if (step.lengthSq() > 0) {
          step.normalize().multiplyScalar(dt * WALK_SPEED * (k.has('shift') ? 2 : 1))
          camera.position.add(step)
          c.target.add(step)
        }
      }
      if (camera.position.y < EYE_MIN) camera.position.y = EYE_MIN
      c.update()
      FOCUS.copy(c.target)
      return
    }

    const st = STATIONS[Math.min(station, STATIONS.length - 1)]
    const now = state.clock.elapsedTime
    if (enteredAt.current < 0) enteredAt.current = now
    const t = animate ? now - enteredAt.current : 0

    // blend to the portrait framing as the screen narrows (n is 0 wide, 1 portrait)
    const framing = st.narrow && n > 0 ? st.narrow : st.camera
    targetPos.set(...st.camera.position)
    targetLook.set(...st.camera.look)
    if (framing !== st.camera) {
      targetPos.lerp(new THREE.Vector3(...framing.position), n)
      targetLook.lerp(new THREE.Vector3(...framing.look), n)
    }
    dir.subVectors(targetLook, targetPos).normalize()
    side.crossVectors(dir, UP).normalize()
    // the slow push-in, and a hand-held few centimetres of drift
    const push = st.dolly * smooth(1.5, 26, t)
    targetPos.addScaledVector(dir, push)
    if (animate) {
      targetPos.addScaledVector(side, pointer.current.x * 0.22 + Math.sin(now * 0.17) * 0.05)
      targetPos.y += -pointer.current.y * 0.1 + Math.sin(now * 0.23 + 1) * 0.03
      targetLook.addScaledVector(side, pointer.current.x * 0.08)
    }
    const k = 1 - Math.exp(-dt * 1.3)
    pos.current.lerp(targetPos, k)
    look.current.lerp(targetLook, k)
    camera.position.copy(pos.current)
    camera.lookAt(look.current)
    FOCUS.copy(look.current)
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      domElement={gl.domElement}
      enabled={explore}
      enablePan={false}
      enableZoom
      enableRotate={explore || !coarse}
      enableDamping
      dampingFactor={0.07}
      rotateSpeed={0.45}
      zoomSpeed={0.8}
      minDistance={1.2}
      maxDistance={80}
      minPolarAngle={0.12}
      maxPolarAngle={Math.PI / 2 - 0.02}
    />
  )
}
