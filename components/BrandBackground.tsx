import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {Brand} from '../brands';

/** Fundo da marca: papel, grade pontilhada e halo radial discretos (DNA MGLabs). */
export const BrandBackground: React.FC<{brand: Brand; escuro?: boolean; halo?: boolean}> = ({brand, escuro = false, halo = true}) => {
  const frame = useCurrentFrame();
  const fundo = escuro ? brand.cores.escuro : brand.cores.fundo;
  const ponto = escuro ? 'rgba(255,255,255,0.10)' : brand.cores.fio;
  const pontilhado = brand.textura === 'grade-pontilhada' || brand.textura === 'halftone';
  return (
    <AbsoluteFill style={{background: fundo}}>
      {pontilhado && (
        <AbsoluteFill
          style={{
            backgroundImage: `radial-gradient(${ponto} 1.2px, transparent 1.3px)`,
            backgroundSize: '28px 28px',
            backgroundPosition: `0 ${-(frame * 0.15) % 28}px`,
            opacity: 0.7,
          }}
        />
      )}
      {halo && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(60% 45% at 50% 38%, ${escuro ? 'rgba(189,208,193,0.16)' : 'rgba(255,255,255,0.75)'} 0%, transparent 70%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
