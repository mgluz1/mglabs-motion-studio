import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';

export type Keyframe = {f: number; zoom?: number; x?: number; y?: number; rot?: number};

/**
 * Câmera virtual: zoom, pan e rotação por quadros-chave.
 * x/y em % do quadro (positivo move o conteúdo para a esquerda/cima, como uma câmera indo para a direita/baixo).
 */
export const Camera: React.FC<{keys: Keyframe[]; ease?: (t: number) => number; children: React.ReactNode}> = ({keys, ease, children}) => {
  const frame = useCurrentFrame();
  const fs = keys.map((k) => k.f);
  const val = (sel: (k: Keyframe) => number | undefined, def: number) =>
    keys.length < 2
      ? sel(keys[0] ?? {f: 0}) ?? def
      : interpolate(frame, fs, keys.map((k) => sel(k) ?? def), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const z = val((k) => k.zoom, 1);
  const x = val((k) => k.x, 0);
  const y = val((k) => k.y, 0);
  const r = val((k) => k.rot, 0);
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${z}) translate(${-x}%, ${-y}%) rotate(${r}deg)`, transformOrigin: '50% 50%'}}>
      {children}
    </div>
  );
};

/** Parallax: desloca a camada proporcionalmente ao quadro (profundidade 0 = fixa). */
export const Parallax: React.FC<{profundidade: number; deslocamento?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  profundidade, deslocamento = 120, children, style,
}) => {
  const frame = useCurrentFrame();
  const y = -frame * (deslocamento / 300) * profundidade;
  return <div style={{position: 'absolute', inset: 0, transform: `translateY(${y}px)`, ...style}}>{children}</div>;
};
