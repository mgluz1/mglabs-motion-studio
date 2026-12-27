import React from 'react';
import {useCurrentFrame, interpolate, Easing, AbsoluteFill} from 'remotion';

/** Escurece tudo menos um retângulo (destaque de funcionalidade). Coordenadas em px do contêiner. */
export const Spotlight: React.FC<{x: number; y: number; w: number; h: number; start: number; fim: number; raio?: number; opacidade?: number}> = ({
  x, y, w, h, start, fim, raio = 18, opacidade = 0.62,
}) => {
  const frame = useCurrentFrame();
  const e = Easing.bezier(0.16, 1, 0.3, 1);
  const ent = interpolate(frame, [start, start + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
  const sai = interpolate(frame, [fim - 10, fim], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const a = ent * (1 - sai);
  if (a <= 0) return null;
  const pad = (1 - ent) * 60;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: x - pad, top: y - pad, width: w + pad * 2, height: h + pad * 2, borderRadius: raio,
        boxShadow: `0 0 0 4000px rgba(10,12,11,${opacidade * a})`, outline: `3px solid rgba(255,255,255,${0.9 * a})`, outlineOffset: 4}} />
    </AbsoluteFill>
  );
};
