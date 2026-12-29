import * as THREE from 'three'

/** Draco decoder served from /public so the site works offline and without a CDN. */
export const DRACO = '/draco/'

/**
 * Shadows on every mesh of a loaded model, and a little less environment light so the
 * skins keep their contrast against the bright sky.
 */
export function prepareModel(root: THREE.Object3D, envMapIntensity = 1, tint?: string) {
  root.traverse((o) => {
    if (!(o as THREE.Mesh).isMesh) return
    const mesh = o as THREE.Mesh
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.frustumCulled = false
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    for (const m of mats) {
      const std = m as THREE.MeshStandardMaterial
      if (std.isMeshStandardMaterial) {
        std.envMapIntensity = envMapIntensity
        if (tint && !std.userData.tinted) {
          std.color.multiply(new THREE.Color(tint))
          std.userData.tinted = true
        }
        if (std.transparent === false && std.alphaTest === 0) std.side = THREE.FrontSide
      }
    }
  })
}
