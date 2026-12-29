import { useMemo } from 'react'
import { useLoader } from '@react-three/fiber'
import { RGBELoader } from 'three-stdlib'
import * as THREE from 'three'

/**
 * The sky photo projected onto a dome whose lower half is flattened into a floor, so the
 * photo's own ground sits under the animals and lines up with the horizon from any angle.
 * (drei's version of this includes a shader chunk three.js no longer ships.)
 */
const vertexShader = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 vWorldPosition;
  uniform float radius;
  uniform float height;
  uniform sampler2D map;
  #include <common>

  float diskIntersectWithBackFaceCulling(vec3 ro, vec3 rd, vec3 c, vec3 n, float r) {
    float d = dot(rd, n);
    if (d > 0.0) { return 1e6; }
    vec3 o = ro - c;
    float t = -dot(n, o) / d;
    vec3 q = o + rd * t;
    return (dot(q, q) < r * r) ? t : 1e6;
  }
  float sphereIntersect(vec3 ro, vec3 rd, vec3 ce, float ra) {
    vec3 oc = ro - ce;
    float b = dot(oc, rd);
    float c = dot(oc, oc) - ra * ra;
    float h = b * b - c;
    if (h < 0.0) { return -1.0; }
    h = sqrt(h);
    return -b + h;
  }
  vec3 project() {
    vec3 p = normalize(vWorldPosition);
    vec3 camPos = cameraPosition;
    camPos.y -= height;
    float intersection = sphereIntersect(camPos, p, vec3(0.0), radius);
    if (intersection > 0.0) {
      vec3 h = vec3(0.0, -height, 0.0);
      float intersection2 = diskIntersectWithBackFaceCulling(camPos, p, h, vec3(0.0, 1.0, 0.0), radius);
      p = (camPos + min(intersection, intersection2) * p) / radius;
    } else {
      p = vec3(0.0, 1.0, 0.0);
    }
    return p;
  }
  void main() {
    vec3 direction = normalize(project());
    vec2 uv = equirectUv(direction);
    vec3 outcolor = texture2D(map, uv).rgb;
    gl_FragColor = vec4(outcolor, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

interface Props {
  file: string
  /** camera height the photo was taken at, in scene metres */
  height?: number
  /** radius of the flattened floor */
  radius?: number
  /** size of the dome mesh */
  scale?: number
}

export function Sky({ file, height = 14, radius = 150, scale = 240 }: Props) {
  const tex = useLoader(RGBELoader, file)
  const material = useMemo(() => {
    tex.mapping = THREE.EquirectangularReflectionMapping
    return new THREE.ShaderMaterial({
      uniforms: { map: { value: tex }, height: { value: height }, radius: { value: radius } },
      vertexShader,
      fragmentShader,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  }, [tex, height, radius])
  return (
    <mesh material={material} scale={scale} renderOrder={-1} frustumCulled={false}>
      <icosahedronGeometry args={[1, 16]} />
    </mesh>
  )
}
