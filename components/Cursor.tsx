import React from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';

export type PontoCursor = {f: number; x: number; y: number; clique?: boolean};

/** Cursor que passeia entre pontos e mostra um anel no clique. Coordenadas em px dentro do contêiner. */
export const Cursor: React.FC<{pontos: PontoCursor[]; cor?: string}> = ({pontos, cor = '#151917'}) => {
  const frame = useCurrentFrame();
  const fs = pontos.map((p) => p.f);
  const ease = Easing.bezier(0.2, 0.75, 0.23, 1);
  const x = interpolate(frame, fs, pontos.map((p) => p.x), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const y = interpolate(frame, fs, pontos.map((p) => p.y), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const clique = pontos.filter((p) => p.clique).map((p) => frame - p.f).find((d) => d >= 0 && d < 14);
  return (
    <div style={{position: 'absolute', left: x, top: y, pointerEvents: 'none'}}>
      {clique !== undefined && (
        <div style={{position: 'absolute', left: -22, top: -22, width: 44, height: 44, borderRadius: 99, border: `3px solid ${cor}`, opacity: 1 - clique / 14, transform: `scale(${0.4 + clique / 10})`}} />
      )}
      <svg width="34" height="34" viewBox="0 0 24 24" style={{transform: `scale(${clique !== undefined && clique < 4 ? 0.85 : 1})`}}>
        <path d="M4 2l15 9-6.5 1.5L9 19z" fill="#fff" stroke={cor} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
