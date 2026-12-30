import * as THREE from 'three'

export type Vec3 = [number, number, number]

export interface Animal {
  id: 'trex' | 'triceratops' | 'raptor' | 'brachio'
  label: string
  url: string
  position: Vec3
  /** world yaw the head points to (the models all face +z, so this is rotation.y) */
  heading: number
  /** slow breathing: period in seconds and vertical scale amplitude */
  breath: { period: number; amp: number }
  /** keep-out radius for plants */
  clear: number
  /** bounding box width, height, length in metres (click target) */
  size: [number, number, number]
  /** colour multiplier that pulls the skin towards the film palette */
  tint: string
}

export interface Station {
  id: string
  /** project id from content/projects.json, null for the overview */
  projectId: string | null
  animal: Animal['id'] | null
  camera: { position: Vec3; look: Vec3 }
  /** framing used on narrow (portrait) screens, where the card sits under the animal */
  narrow?: { position: Vec3; look: Vec3 }
  /** metres the camera slowly pushes in while the station is open */
  dolly: number
  /** which side of the screen the project card sits on */
  side: 'left' | 'right'
}

const yaw = (dx: number, dz: number) => Math.atan2(dx, dz)

export const ANIMALS: Animal[] = [
  {
    id: 'trex',
    label: 'Tyrannosaurus rex',
    url: '/models/trex-grab3d.glb',
    position: [8, 0, -5],
    heading: yaw(-0.6, 0.8),
    breath: { period: 6.2, amp: 0.004 },
    clear: 7,
    size: [2.9, 6.2, 12],
    tint: '#b8bfb6',
  },
  {
    id: 'triceratops',
    label: 'Triceratops',
    url: '/models/triceratops.glb',
    position: [-7, 0, -3],
    heading: yaw(0.7, 0.71),
    breath: { period: 4.6, amp: 0.005 },
    clear: 5,
    size: [2.9, 4.1, 8.5],
    tint: '#cfd0c8',
  },
  {
    id: 'raptor',
    label: 'Velociraptor',
    url: '/models/velociraptor.glb',
    position: [3.5, 0, 5.5],
    heading: yaw(-0.5, 0.87),
    breath: { period: 2.3, amp: 0.01 },
    clear: 1.6,
    size: [0.6, 1.1, 1.8],
    tint: '#d8d2c6',
  },
  {
    id: 'brachio',
    label: 'Brachiosaurus',
    url: '/models/brachiosaurus.glb',
    position: [-17, 0, -24],
    heading: yaw(0.9, 0.44),
    breath: { period: 8.5, amp: 0.003 },
    clear: 8,
    size: [3.1, 12, 13.4],
    tint: '#cfcdc2',
  },
]

export const STATIONS: Station[] = [
  {
    id: 'overview',
    projectId: null,
    animal: null,
    // on the T. rex's own axis about five metres from the snout, just below its eye line, and
    // slid sideways so the head sits in the right half of the screen clear of the hero text
    camera: { position: [0.9, 4.3, 2.2], look: [4.15, 5.0, -2.1] },
    // portrait: straight down the axis, head in the upper half above the text
    narrow: { position: [1.4, 4.0, 3.2], look: [5.0, 4.4, -1.6] },
    dolly: 0.6,
    side: 'left',
  },
  {
    id: 'trex',
    projectId: 'swiftride',
    animal: 'trex',
    camera: { position: [5.5, 3.4, 5.0], look: [5.3, 4.4, -1.4] },
    dolly: 1.3,
    side: 'left',
  },
  {
    id: 'triceratops',
    projectId: 'civicx',
    animal: 'triceratops',
    camera: { position: [-3.45, 1.8, 4.25], look: [-4.8, 2.4, -0.7] },
    dolly: 1.0,
    side: 'right',
  },
  {
    id: 'raptor',
    projectId: 'local-rag',
    animal: 'raptor',
    camera: { position: [3.13, 1.1, 8.7], look: [3.1, 0.85, 6.15] },
    dolly: 0.45,
    side: 'left',
  },
  {
    id: 'brachio',
    projectId: 'disease-prediction',
    animal: 'brachio',
    camera: { position: [0.5, 4.2, -8.5], look: [-12.5, 7.4, -21] },
    dolly: 2.6,
    side: 'right',
  },
]

/** Where the lens is focused this frame; the camera rig writes it, the depth-of-field effect reads it. */
export const FOCUS = new THREE.Vector3(...STATIONS[0].camera.look)

export function animalById(id: Animal['id']): Animal {
  return ANIMALS.find((a) => a.id === id)!
}
