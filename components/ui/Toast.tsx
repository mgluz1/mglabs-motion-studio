import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import type {Brand} from '../../brands';
import {familia} from '../BrandFonts';

/** Notificação que desliza, fica e sai. `start`/`fim` em quadros locais. */
export const Toast: React.FC<{brand: Brand; titulo: string; texto?: string; start: number; fim: number; escala?: number; icone?: React.ReactNode}> = ({
  brand, titulo, texto, start, fim, escala = 1, icone,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ent = spring({frame: frame - start, fps, config: {damping: 15, stiffness: 160}});
  const sai = interpolate(frame, [fim - 10, fim], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (frame < start || frame > fim) return null;
  return (
    <div style={{display: 'flex', gap: 14 * escala, alignItems: 'center', padding: `${14 * escala}px ${18 * escala}px`, borderRadius: 14 * escala,
      background: brand.cores.superficie, border: `1px solid ${brand.cores.fio}`, boxShadow: '0 18px 40px -16px rgba(0,0,0,.35)',
      transform: `translateY(${(1 - ent) * -40 * escala - sai * 30 * escala}px)`, opacity: Math.min(1, ent * 1.5) * (1 - sai), fontFamily: familia(brand, 'corpo')}}>
      <div style={{width: 34 * escala, height: 34 * escala, borderRadius: 10 * escala, background: brand.cores.primaria, display: 'grid', placeItems: 'center', color: brand.cores.noEscuro, fontSize: 18 * escala, flexShrink: 0}}>
        {icone ?? '✓'}
      </div>
      <div>
        <div style={{fontSize: 19 * escala, fontWeight: 600, color: brand.cores.texto}}>{titulo}</div>
        {texto && <div style={{fontSize: 15 * escala, color: brand.cores.secundario, marginTop: 2 * escala}}>{texto}</div>}
      </div>
    </div>
  );
};
