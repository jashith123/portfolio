import { Bloom, DepthOfField, EffectComposer, Noise, SMAA, ToneMapping, Vignette } from '@react-three/postprocessing'
import { BlendFunction, ToneMappingMode } from 'postprocessing'
import { FOCUS } from './tour'

/** Film-camera finish: shallow focus, soft highlight bloom, ACES tone curve, grain, vignette. */
export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <DepthOfField target={FOCUS} focalLength={0.018} bokehScale={1.3} height={720} />
      <Bloom luminanceThreshold={0.92} luminanceSmoothing={0.25} intensity={0.55} mipmapBlur />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      <Noise opacity={0.035} blendFunction={BlendFunction.OVERLAY} premultiply />
      <Vignette eskil={false} offset={0.18} darkness={0.7} />
      <SMAA />
    </EffectComposer>
  )
}
