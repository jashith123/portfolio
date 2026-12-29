import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { Stars } from '@react-three/drei'
import { CameraRig } from './CameraRig'
import { Dino } from './Dino'
import { Sauropod, Pterosaurs } from './Critters'
import { Bones, Conifers, Ferns, Palms, Rocks } from './Flora'
import { Pond, Terrain } from './Terrain'
import { Fireflies, Volcano } from './Volcano'

export interface DinoSceneProps {
  /** false = draw one still frame (reduced motion or scrolled away) */
  animate: boolean
  /** false = stop rendering entirely while the hero is off screen */
  active: boolean
  onError?: () => void
}

function Moon() {
  return (
    <group position={[26, 16, -42]}>
      <mesh>
        <sphereGeometry args={[3.2, 20, 16]} />
        <meshStandardMaterial color="#e7e2cf" emissive="#cfd4ff" emissiveIntensity={0.9} roughness={1} />
      </mesh>
    </group>
  )
}

/**
 * The prehistoric hero scene. Everything in it is procedural (see CREDITS.md).
 */
export default function DinoScene({ animate, active }: DinoSceneProps) {
  return (
    <Canvas
      className="hero-canvas"
      frameloop={active ? (animate ? 'always' : 'demand') : 'never'}
      dpr={[1, 1.6]}
      shadows={{ type: THREE.PCFShadowMap }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }}
      camera={{ fov: 42, near: 0.1, far: 140, position: [0, 2.7, 10.5] }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <fog attach="fog" args={['#0e1612', 14, 70]} />
      <hemisphereLight args={['#7d93c4', '#3a2f1f', 1.5]} />
      {/* warm bounce from the volcano side, so the dinosaur reads against the dark ground */}
      <pointLight position={[-3, 4.5, 5]} color="#ffb060" intensity={28} distance={26} decay={1.7} />
      {/* cool rim light from the moon side */}
      <directionalLight position={[12, 9, -8]} intensity={1.1} color="#9fb4ff" />
      <directionalLight
        position={[-8, 14, 6]}
        intensity={2.4}
        color="#dfe6ff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-camera-near={1}
        shadow-camera-far={45}
        shadow-bias={-0.0008}
      />
      <Stars radius={90} depth={30} count={1800} factor={3.2} saturation={0} fade speed={animate ? 0.6 : 0} />
      <Moon />
      <Terrain />
      <Pond />
      <Conifers />
      <Palms />
      <Ferns />
      <Rocks />
      <Bones />
      <Volcano animate={animate} />
      <Sauropod animate={animate} />
      <Pterosaurs animate={animate} />
      <Fireflies animate={animate} />
      <Dino animate={animate} />
      <CameraRig animate={animate} />
    </Canvas>
  )
}
