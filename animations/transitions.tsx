import React from 'react';
import {useCurrentFrame, interpolate, AbsoluteFill} from 'remotion';

type Tipo = 'cortina' | 'empurrar' | 'fade' | 'corte';

/**
 * Transição de saída aplicada no fim de uma cena (dentro de uma <Sequence>).
 * `fim` é o último quadro da cena; `dur` a duração da transição em quadros.
 */
export const Saida: React.FC<{tipo?: Tipo; fim: number; dur?: number; cor?: string; children: React.ReactNode}> = ({
  tipo = 'cortina', fim, dur = 12, cor = '#10372f', children,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [fim - dur, fim], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (tipo === 'corte') return <AbsoluteFill>{children}</AbsoluteFill>;
  if (tipo === 'fade') return <AbsoluteFill style={{opacity: 1 - p}}>{children}</AbsoluteFill>;
  if (tipo === 'empurrar') return <AbsoluteFill style={{transform: `translateX(${-p * 100}%)`}}>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill>
      {children}
      <AbsoluteFill style={{background: cor, clipPath: `inset(0 ${100 - p * 100}% 0 0)`}} />
    </AbsoluteFill>
  );
};
