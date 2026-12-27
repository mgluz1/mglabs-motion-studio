import React, {useMemo} from 'react';
import {useCurrentFrame, useVideoConfig, AbsoluteFill} from 'remotion';
import {criarAleatorio} from '../animations/random';

type Tipo = 'poeira' | 'bokeh' | 'faiscas' | 'confete';

/**
 * Partículas determinísticas (mesma semente, mesmo vídeo). Posição é função pura do quadro:
 * não há estado entre quadros, então o render em paralelo sai idêntico.
 */
export const Particulas: React.FC<{tipo?: Tipo; quantidade?: number; cor?: string; cores?: string[]; semente?: number; start?: number; opacidade?: number}> = ({
  tipo = 'poeira', quantidade = 60, cor = '#ffffff', cores, semente = 7, start = 0, opacidade = 1,
}) => {
  const frame = useCurrentFrame() - start;
  const {width, height} = useVideoConfig();
  const ps = useMemo(() => {
    const r = criarAleatorio(semente);
    return Array.from({length: quantidade}, () => ({x: r(), y: r(), z: r(), v: r(), fase: r() * Math.PI * 2, c: r()}));
  }, [quantidade, semente]);
  if (frame < 0) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: opacidade}}>
      {ps.map((p, i) => {
        const corP = cores ? cores[Math.floor(p.c * cores.length)] : cor;
        if (tipo === 'faiscas') {
          // saem do centro, aceleram e somem
          const vida = 40 + p.v * 30;
          const t = ((frame + p.fase * 10) % vida) / vida;
          const ang = p.fase;
          const dist = t * (0.25 + p.z * 0.45) * Math.min(width, height);
          return <div key={i} style={{position: 'absolute', left: width / 2 + Math.cos(ang) * dist, top: height / 2 + Math.sin(ang) * dist,
            width: 3 + p.z * 4, height: 3 + p.z * 4, borderRadius: 99, background: corP, opacity: (1 - t) * 0.9, boxShadow: `0 0 12px ${corP}`}} />;
        }
        if (tipo === 'confete') {
          const y = ((p.y * height + frame * (3 + p.v * 5)) % (height + 60)) - 30;
          const x = p.x * width + Math.sin(frame * 0.05 + p.fase) * 30;
          return <div key={i} style={{position: 'absolute', left: x, top: y, width: 10 + p.z * 8, height: 5 + p.z * 4, background: corP,
            transform: `rotate(${frame * (2 + p.v * 6) + p.fase * 57}deg)`, borderRadius: 2}} />;
        }
        const tam = tipo === 'bokeh' ? 30 + p.z * 110 : 1.5 + p.z * 3.5;
        const x = (p.x * width + frame * (0.15 + p.v * 0.5) * (tipo === 'bokeh' ? 0.6 : 1)) % (width + tam) - tam / 2;
        const y = p.y * height + Math.sin(frame * 0.02 + p.fase) * (tipo === 'bokeh' ? 20 : 12) - frame * p.v * 0.25;
        const brilho = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.06 + p.fase));
        return <div key={i} style={{position: 'absolute', left: x, top: ((y % height) + height) % height, width: tam, height: tam, borderRadius: 99,
          background: tipo === 'bokeh' ? `radial-gradient(circle, ${corP} 0%, transparent 68%)` : corP,
          opacity: (tipo === 'bokeh' ? 0.18 + p.z * 0.2 : 0.6) * brilho, filter: tipo === 'bokeh' ? `blur(${2 + (1 - p.z) * 6}px)` : undefined}} />;
      })}
    </AbsoluteFill>
  );
};
