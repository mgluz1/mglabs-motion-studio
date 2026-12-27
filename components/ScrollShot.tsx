import React from 'react';
import {Img, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';

/**
 * Captura de página inteira rolando dentro de uma janela (determinístico, quadro a quadro).
 * `ate` é a fração da altura rolada no fim (0..1). Use capturas reais, nunca telas inventadas.
 */
export const ScrollShot: React.FC<{src: string; inicio: number; fim: number; ate?: number; larguraPx: number; alturaJanelaPx: number; alturaImagemRelativa?: number}> = ({
  src, inicio, fim, ate = 0.55, larguraPx, alturaJanelaPx, alturaImagemRelativa = 4,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [inicio, fim], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0.04, 0.15, 1)});
  const alturaImg = larguraPx * alturaImagemRelativa;
  const deslocamento = Math.max(0, alturaImg - alturaJanelaPx) * ate * p;
  const url = src.startsWith('http') ? src : staticFile(src);
  return <Img src={url} style={{position: 'absolute', top: 0, left: 0, width: larguraPx, transform: `translateY(${-deslocamento}px)`}} />;
};
