import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {criarAleatorio} from '../../animations/random';
import {mola} from '../../animations/lanca';

type Pos = {x: number; y: number};
const em0 = (x: number, y: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: 2, height: 2, overflow: 'visible'});

/** Faísca de quatro pontas que nasce, gira e pisca. */
export const Faisca: React.FC<Pos & {em: number; t?: number; cor: string; fase?: number}> = ({x, y, em, t = 60, cor, fase = 0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < em) return null;
  const s = (f - em) / fps;
  const e = mola(s, 2.6, 0.45) * (0.82 + 0.18 * Math.sin(s * 4.4 + fase));
  return (
    <svg style={em0(x, y)}>
      <path transform={`rotate(${Math.sin(s * 1.7 + fase) * 16}) scale(${(e * t) / 50})`} d="M0-50C5-14 14-5 50 0C14 5 5 14 0 50C-5 14-14 5-50 0C-14-5-5-14 0-50Z" fill={cor} />
    </svg>
  );
};

/** Traços que saltam de um ponto no instante de um impacto. */
export const Estouro: React.FC<Pos & {em: number; cores: string[]; n?: number; r?: number; dur?: number; semente?: number; espessura?: number}> = ({x, y, em, cores, n = 12, r = 190, dur = 0.42, semente = 1, espessura = 9}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = (f - em) / fps / dur;
  if (t < 0 || t > 1) return null;
  const rnd = criarAleatorio(semente);
  const cab = 1 - (1 - t) ** 3;
  const cau = 1 - (1 - Math.max(0, t - 0.16) / 0.84) ** 2.2;
  return (
    <svg style={em0(x, y)}>
      {Array.from({length: n}, (_, i) => {
        const a = ((i + (rnd() - 0.5) * 0.7) / n) * Math.PI * 2;
        const alc = r * (0.72 + rnd() * 0.56);
        const p0 = alc * (0.42 + 0.58 * cau);
        const p1 = alc * (0.42 + 0.58 * cab);
        return <line key={i} x1={Math.cos(a) * p0} y1={Math.sin(a) * p0} x2={Math.cos(a) * p1} y2={Math.sin(a) * p1} stroke={cores[i % cores.length]} strokeWidth={espessura} strokeLinecap="round" opacity={p1 - p0 < 1 ? 0 : 1} />;
      })}
    </svg>
  );
};

/** Espinhos que fogem do centro: impacto de revelação. */
export const Impacto: React.FC<{em: number; cor: string; n?: number; dur?: number}> = ({em, cor, n = 30, dur = 0.85}) => {
  const f = useCurrentFrame();
  const {fps, width: w, height: h} = useVideoConfig();
  const t = (f - em) / fps / dur;
  if (t < 0 || t > 1) return null;
  const rnd = criarAleatorio(7);
  const q = 1 - (1 - t) ** 3;
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <g transform={`translate(${w / 2} ${h / 2})`}>
        {Array.from({length: n}, (_, i) => {
          const a = ((i + rnd() * 0.6) / n) * 360;
          const ini = 330 + q * (520 + rnd() * 340);
          const larg = (11 + rnd() * 16) * (1 - t * 0.75);
          return <polygon key={i} transform={`rotate(${a}) translate(${ini} 0)`} points={`0,0 ${260 + rnd() * 260},${-larg} ${260 + rnd() * 260},${larg}`} fill={cor} />;
        })}
      </g>
    </svg>
  );
};

/** Sublinhado à mão, desenhado da esquerda para a direita. */
export const Rabisco: React.FC<Pos & {em: number; largura: number; cor: string; dur?: number; espessura?: number}> = ({x, y, em, largura, cor, dur = 0.36, espessura = 11}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = Math.min(1, Math.max(0, (f - em) / fps / dur));
  if (t <= 0) return null;
  const q = 1 - (1 - t) ** 2.4;
  const k = largura / 400;
  return (
    <svg style={em0(x, y)}>
      <path d={`M${2 * k} 22C${110 * k} 4 ${268 * k}-6 ${398 * k} 2C${300 * k} 8 ${176 * k} 18 ${92 * k} 34C${180 * k} 24 ${268 * k} 22 ${330 * k} 27`} fill="none" stroke={cor} strokeWidth={espessura} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${q} 1.2`} />
    </svg>
  );
};

/** Toque de dedo ou clique: ponto que afunda e anel que abre. */
export const Toque: React.FC<Pos & {em: number; cor: string; r?: number}> = ({x, y, em, cor, r = 74}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = (f - em) / fps;
  if (s < -0.16 || s > 0.5) return null;
  const chega = Math.min(1, (s + 0.16) / 0.16);
  const abre = Math.max(0, s) / 0.5;
  return (
    <svg style={em0(x, y)}>
      <circle r={r * (1.5 - 0.95 * chega)} fill={cor} opacity={0.28 * chega * (1 - abre)} />
      {s > 0 && <circle r={r * (0.5 + 1.1 * (1 - (1 - abre) ** 3))} fill="none" stroke={cor} strokeWidth={7 * (1 - abre)} />}
    </svg>
  );
};
