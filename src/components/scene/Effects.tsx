import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer, N8AO, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { palette } from "@/config/themes";

/**
 * Procedural reflection environment (no HDR download): a few soft light cards
 * give metal, ceramic and varnished wood something to reflect.
 */
export function SceneEnvironment() {
  return (
    <Environment resolution={64} frames={1} environmentIntensity={0.28}>
      <Lightformer form="rect" intensity={2} color="#ffd9a0" position={[0, 3, -2]} rotation={[Math.PI / 2, 0, 0]} scale={[3, 3, 1]} />
      <Lightformer form="rect" intensity={1.2} color={palette.violet} position={[-4, 1.5, -2]} rotation={[0, Math.PI / 2, 0]} scale={[4, 2, 1]} />
      <Lightformer form="rect" intensity={0.8} color="#8ea2ff" position={[4, 1.5, -4]} rotation={[0, -Math.PI / 2, 0]} scale={[2, 2, 1]} />
    </Environment>
  );
}

/**
 * High-tier only. AO grounds every object, bloom makes bulbs and the screen glow,
 * the vignette focuses the eye. Tone mapping moves here because the composer
 * renders to an offscreen buffer.
 */
export function Effects() {
  return (
    <EffectComposer multisampling={4}>
      <N8AO halfRes aoRadius={0.45} intensity={2.2} distanceFalloff={0.6} quality="medium" />
      <Bloom mipmapBlur intensity={0.55} luminanceThreshold={1} luminanceSmoothing={0.2} radius={0.7} />
      <Vignette offset={0.28} darkness={0.62} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
