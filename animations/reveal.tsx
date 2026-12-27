import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import type {Brand} from '../brands';
import {curva, progresso, ms} from './easing';

type Props = {
  brand: Brand;
  start?: number;        // quadro de início
  duracaoMs?: number;    // padrão: início da faixa de saída da marca
  distancia?: number;    // px de deslocamento vertical
  children: React.ReactNode;
  style?: React.CSSProperties;
};

/** Entrada por máscara: o conteúdo sobe de dentro de uma linha cortada. */
export const RevealLinha: React.FC<Props> = ({brand, start = 0, duracaoMs, distancia = 1.1, children, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = ms(duracaoMs ?? brand.movimento.saidaMs[0] ?? 600, fps) || 1;
  const p = progresso(frame, start, dur, curva(brand.movimento.entrada));
  return (
    <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', ...style}}>
      <span style={{display: 'inline-block', transform: `translateY(${interpolate(p, [0, 1], [distancia * 100, 0])}%)`}}>
        {children}
      </span>
    </span>
  );
};

/** Entrada simples: opacidade + leve subida. */
export const Surge: React.FC<Props> = ({brand, start = 0, duracaoMs, distancia = 24, children, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = ms(duracaoMs ?? brand.movimento.saidaMs[0] ?? 600, fps) || 1;
  const p = progresso(frame, start, dur, curva(brand.movimento.entrada));
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * distancia}px)`, ...style}}>{children}</div>;
};
