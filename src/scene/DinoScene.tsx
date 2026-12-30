import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import * as THREE from 'three'
import { CameraRig } from './CameraRig'
import { STATIONS, type Animal } from './tour'

type AnimalId = Animal['id']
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
  /** a dinosaur was clicked */
  onPick?: (id: AnimalId) => void
}

export const HDRI = '/hdri/lush_dirt_path_2k.hdr'
/** the same panorama as a sharp 8K photo for the visible background */
export const SKY_PHOTO = '/hdri/lush_dirt_path_8k.jpg'

/** Sun breaking through the canopy from behind-left: rim light and long shadows towards the camera. */
function Sun() {
  return (
    <directionalLight
      position={[-26, 30, -18]}
      intensity={2.6}
      color="#ffe2bd"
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

/** Soft green-tinted fill from the camera side, like bounce off the foliage. */
function Fill() {
  return (
    <>
      <directionalLight position={[18, 10, 30]} intensity={0.7} color="#dfe8d0" />
      {/* soft front light so the T. rex face reads on the landing view (sun is behind it) */}
      <directionalLight position={[-6, 9, 14]} intensity={0.9} color="#ffe9d2" />
    </>
  )
}

/**
 * The hero scene: scanned sky, scanned ground and plants, and photoreal dinosaur models
 * (see CREDITS.md for every source and licence).
 */
export default function DinoScene({ animate, active, ready, explore, station, onPick }: DinoSceneProps) {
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
        toneMappingExposure: 1.1,
      }}
      camera={{ fov: 38, near: 0.2, far: 500, position: STATIONS[0].camera.position }}
    >
      <Suspense fallback={null}>
        {/* the sky photo lights everything and is projected onto a far ground dome */}
        <Environment files={HDRI} environmentIntensity={1.0} />
        <Sky file={SKY_PHOTO} height={7} radius={60} scale={140} />
        <Sun />
        <Fill />
        <Ground />
        <Plants />
        <Cast animate={animate} onPick={onPick} station={station} />
        <Pteranodons animate={animate} />
        <Effects />
      </Suspense>
      <fogExp2 attach="fog" args={['#a9b59a', 0.007]} />
      <CameraRig animate={animate} explore={explore} station={station} />
    </Canvas>
  )
}
