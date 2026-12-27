import React from 'react';
import {EffectComposer, Bloom, DepthOfField, Vignette, ToneMapping} from '@react-three/postprocessing';
import {ToneMappingMode} from 'postprocessing';

/**
 * Pós-produção da cena 3D: brilho nas luzes fortes (bloom), profundidade de campo e tom de filme.
 * foco: distância do foco em unidades da cena (a câmera fica a z unidades do produto).
 */
export const Efeitos3D: React.FC<{foco?: number; abertura?: number; bloom?: number; profundidade?: boolean}> = ({foco = 9, abertura = 0.035, bloom = 0.9, profundidade = true}) => (
  <EffectComposer multisampling={4}>
    <Bloom intensity={bloom} luminanceThreshold={0.62} luminanceSmoothing={0.25} mipmapBlur radius={0.7} />
    {profundidade ? <DepthOfField worldFocusDistance={foco} worldFocusRange={2.2} bokehScale={4} focalLength={abertura} /> : <></>}
    <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    <Vignette offset={0.3} darkness={0.55} />
  </EffectComposer>
);
