import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import * as THREE from 'three'
import { CameraRig } from './CameraRig'
import { STATIONS } from './tour'
import { Cast } from './Cast'
import { Pteranodons } from './Pteranodons'
import { Ground } from './Ground'
import { Plants } from './Plants'
import { Effects } from './Effects'
import { Sky } from './Sky'

export interface DinoSceneProps {
  /** false = draw one still frame (reduced motion or scrolled away) */
  animate: boolean
  /** false = stop rendering entirely while the hero is off screen */
  active: boolean
  /** adds a class once every asset is in so the canvas can fade over the still image */
  ready: boolean
  /** free camera: zoom, touch rotation and keyboard walking */
  explore: boolean
  /** tour station index (0 = overview) */
  station: number
}

export const HDRI = '/hdri/dikhololo_sunset_2k.hdr'

/** Low sun from behind the animals, so they are rim-lit and throw long shadows towards the camera. */
function Sun() {
  return (
    <directionalLight
      position={[-34, 16, -26]}
      intensity={3.2}
      color="#ffc98a"
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-32}
      shadow-camera-right={32}
      shadow-camera-top={32}
      shadow-camera-bottom={-32}
      shadow-camera-near={5}
      shadow-camera-far={110}
      shadow-bias={-0.0004}
      shadow-normalBias={0.06}
    />
  )
}

/** Soft warm fill from the camera side so the skins are not lost in their own shadow. */
function Fill() {
  return <directionalLight position={[18, 10, 30]} intensity={0.9} color="#ffd9b0" />
}

/**
 * The hero scene: scanned sky, scanned ground and plants, and photoreal dinosaur models
 * (see CREDITS.md for every source and licence).
 */
export default function DinoScene({ animate, active, ready, explore, station }: DinoSceneProps) {
  const phone = typeof window !== 'undefined' && window.innerWidth < 720
  return (
    <Canvas
      className={`hero-canvas${ready ? ' is-ready' : ''}`}
      frameloop={active ? (animate ? 'always' : 'demand') : 'never'}
      dpr={phone ? [1, 1.25] : [1, 2]}
      shadows={{ type: THREE.PCFShadowMap }}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      camera={{ fov: 38, near: 0.2, far: 500, position: STATIONS[0].camera.position }}
    >
      <Suspense fallback={null}>
        {/* the sky photo lights everything and is projected onto a far ground dome */}
        <Environment files={HDRI} environmentIntensity={1.05} />
        <Sky file={HDRI} height={14} radius={150} scale={240} />
        <Sun />
        <Fill />
        <Ground />
        <Plants />
        <Cast animate={animate} />
        <Pteranodons animate={animate} />
        <Effects />
      </Suspense>
      <fogExp2 attach="fog" args={['#cdb493', 0.0045]} />
      <CameraRig animate={animate} explore={explore} station={station} />
    </Canvas>
  )
}
