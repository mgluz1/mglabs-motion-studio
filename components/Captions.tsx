import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {Brand} from '../brands';
import {familia} from './BrandFonts';

export type Palavra = {texto: string; inicio: number; fim: number}; // segundos

/** Legenda palavra por palavra, sincronizada com a narração (tempos em segundos). */
export const Captions: React.FC<{brand: Brand; palavras: Palavra[]; tamanho: number; porLinha?: number}> = ({brand, palavras, tamanho, porLinha = 4}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const idx = palavras.findIndex((p) => t >= p.inicio && t < p.fim);
  if (idx < 0) return null;
  const inicioGrupo = Math.floor(idx / porLinha) * porLinha;
  const grupo = palavras.slice(inicioGrupo, inicioGrupo + porLinha);
  return (
    <div style={{fontFamily: familia(brand, 'corpo'), fontSize: tamanho, fontWeight: 700, textAlign: 'center', lineHeight: 1.15}}>
      {grupo.map((p, i) => (
        <span key={i} style={{color: inicioGrupo + i === idx ? brand.cores.destaque : brand.cores.noEscuro, padding: '0 .12em', textShadow: '0 2px 12px rgba(0,0,0,.45)'}}>{p.texto}</span>
      ))}
    </div>
  );
};
