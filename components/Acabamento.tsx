import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import type {Brand} from '../brands';
import {Grao} from './ProductStage';

/**
 * Acabamento de cor e de lente por marca (a "correção de cor" do vídeo):
 * contraste, saturação, temperatura, vinheta, grão, vazamento de luz e aberração cromática nas bordas.
 * Os valores vêm de brand.acabamento; sem eles, o vídeo sai sem tratamento.
 */
export type AcabamentoMarca = {
  contraste?: number; // 1 = neutro
  saturacao?: number; // 1 = neutro
  brilho?: number; // 1 = neutro
  temperatura?: number; // -1 frio … 1 quente
  vinheta?: number; // 0..1
  grao?: number; // 0..0.2
  luz?: string | null; // cor do vazamento de luz
  aberracao?: number; // px nas bordas (0 = desligado)
};

export const Acabamento: React.FC<{brand: Brand; children: React.ReactNode; intensidade?: number}> = ({brand, children, intensidade = 1}) => {
  const a: AcabamentoMarca = brand.acabamento ?? {};
  const frame = useCurrentFrame();
  const {durationInFrames, width} = useVideoConfig();
  const k = intensidade;
  const mix = (v: number | undefined, neutro: number) => neutro + ((v ?? neutro) - neutro) * k;
  const temp = (a.temperatura ?? 0) * k;
  const filtro = `contrast(${mix(a.contraste, 1)}) saturate(${mix(a.saturacao, 1)}) brightness(${mix(a.brilho, 1)})`;
  const id = `ab-${brand.id}`;
  // vazamento de luz: mancha quente que atravessa a tela devagar, uma vez por vídeo
  const lx = interpolate(frame, [0, durationInFrames], [-20, 120]);
  const pulsoLuz = 0.55 + 0.45 * Math.sin(frame / 37);
  const ab = (a.aberracao ?? 0) * k * (width / 1080);
  return (
    <AbsoluteFill>
      {ab > 0 && (
        <svg width="0" height="0" style={{position: 'absolute'}}>
          <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
            <feOffset in="r" dx={ab} dy="0" result="r2" />
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="gb" />
            <feOffset in="gb" dx={-ab * 0.4} dy="0" result="gb2" />
            <feBlend in="r2" in2="gb2" mode="screen" />
          </filter>
        </svg>
      )}
      <AbsoluteFill style={{filter: filtro + (ab > 0 ? ` url(#${id})` : '')}}>{children}</AbsoluteFill>
      {temp !== 0 && (
        <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'soft-light', opacity: Math.abs(temp) * 0.35, background: temp > 0 ? '#ff9a3c' : '#3c8dff'}} />
      )}
      {a.luz && (
        <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.22 * k * pulsoLuz,
          background: `radial-gradient(ellipse 45% 70% at ${lx}% 20%, ${a.luz} 0%, transparent 70%)`}} />
      )}
      {(a.vinheta ?? 0) > 0 && (
        <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'multiply', background: `radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,${(a.vinheta ?? 0) * k}) 135%)`}} />
      )}
      {(a.grao ?? 0) > 0 && <Grao opacidade={(a.grao ?? 0) * k} />}
    </AbsoluteFill>
  );
};
