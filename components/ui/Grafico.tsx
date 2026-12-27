import React from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import type {Brand} from '../../brands';
import {familia} from '../BrandFonts';

const p = (frame: number, a: number, d: number) =>
  interpolate(frame, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});

/** Barras que crescem em sequência. Dados vêm do briefing: nunca invente números de cliente. */
export const GraficoBarras: React.FC<{brand: Brand; dados: {rotulo: string; valor: number}[]; largura: number; altura: number; start?: number; destaque?: number}> = ({
  brand, dados, largura, altura, start = 0, destaque,
}) => {
  const frame = useCurrentFrame();
  const max = Math.max(...dados.map((d) => d.valor), 1);
  const gap = largura * 0.04;
  const bw = (largura - gap * (dados.length - 1)) / dados.length;
  return (
    <div style={{position: 'relative', width: largura, height: altura, display: 'flex', alignItems: 'flex-end', gap}}>
      {dados.map((d, i) => {
        const h = (d.valor / max) * (altura - 40) * p(frame, start + i * 4, 26);
        return (
          <div key={d.rotulo} style={{width: bw, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
            <div style={{width: '100%', height: h, borderRadius: 8, background: i === destaque ? brand.cores.primaria : brand.cores.fio}} />
            <div style={{fontFamily: familia(brand, 'mono'), fontSize: Math.max(12, bw * 0.18), color: brand.cores.secundario}}>{d.rotulo}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Linha que se desenha (stroke-dashoffset) com área sob ela. */
export const GraficoLinha: React.FC<{brand: Brand; valores: number[]; largura: number; altura: number; start?: number; dur?: number}> = ({
  brand, valores, largura, altura, start = 0, dur = 40,
}) => {
  const frame = useCurrentFrame();
  const max = Math.max(...valores);
  const min = Math.min(...valores);
  const pts = valores.map((v, i) => [(i / (valores.length - 1)) * largura, altura - ((v - min) / (max - min || 1)) * altura * 0.9 - altura * 0.05]);
  const d = pts.map((pt, i) => `${i ? 'L' : 'M'}${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(' ');
  const comp = pts.reduce((acc, pt, i) => (i ? acc + Math.hypot(pt[0] - pts[i - 1][0], pt[1] - pts[i - 1][1]) : 0), 0);
  const prog = p(frame, start, dur);
  return (
    <svg width={largura} height={altura} style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={brand.cores.primaria} stopOpacity="0.28" />
          <stop offset="1" stopColor={brand.cores.primaria} stopOpacity="0" />
        </linearGradient>
        <clipPath id="revela"><rect x="0" y="-20" width={largura * prog} height={altura + 40} /></clipPath>
      </defs>
      <path d={`${d} L${largura},${altura} L0,${altura} Z`} fill="url(#area)" clipPath="url(#revela)" />
      <path d={d} fill="none" stroke={brand.cores.primaria} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={comp} strokeDashoffset={comp * (1 - prog)} />
    </svg>
  );
};
