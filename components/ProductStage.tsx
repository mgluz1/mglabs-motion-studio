import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';

/**
 * Palco de produto: fundo com luz de recorte, chão com reflexo e vinheta.
 * O produto entra como children (imagem, SVG ou cena 3D) e ganha um reflexo espelhado.
 */
export const ProductStage: React.FC<{fundo: string; luz: string; children: React.ReactNode; reflexo?: boolean; luzX?: number; horizonte?: number; opaco?: boolean}> = ({
  fundo, luz, children, reflexo = true, luzX = 50, horizonte = 0.68, opaco = false,
}) => {
  const frame = useCurrentFrame();
  const respira = 0.9 + 0.1 * Math.sin(frame * 0.03);
  // Com pós-produção 3D o canvas sai opaco e cobriria o fundo: a luz do palco passa a ser somada por cima (screen).
  const luzes = (
    <>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at ${luzX}% ${horizonte * 70}%, ${luz} 0%, transparent 70%)`, opacity: (opaco ? 0.32 : 0.55) * respira, mixBlendMode: opaco ? 'screen' : undefined}} />
      <AbsoluteFill style={{top: `${horizonte * 100}%`, background: `linear-gradient(${luz}22, transparent 60%)`, opacity: 0.6, mixBlendMode: opaco ? 'screen' : undefined}} />
    </>
  );
  return (
    <AbsoluteFill style={{background: fundo, overflow: 'hidden'}}>
      {!opaco && luzes}
      <AbsoluteFill>{children}</AbsoluteFill>
      {opaco && luzes}
      {reflexo && (
        <AbsoluteFill style={{top: `${horizonte * 100}%`, overflow: 'hidden', opacity: 0.22, maskImage: 'linear-gradient(black, transparent 45%)', WebkitMaskImage: 'linear-gradient(black, transparent 45%)'}}>
          <AbsoluteFill style={{top: `-${horizonte * 100}%`, transform: `scaleY(-1)`, transformOrigin: `50% ${horizonte * 100}%`, filter: 'blur(3px)'}}>{children}</AbsoluteFill>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.65) 100%)'}} />
    </AbsoluteFill>
  );
};

/** Grão de filme leve, determinístico (troca de padrão a cada 2 quadros). */
export const Grao: React.FC<{opacidade?: number}> = ({opacidade = 0.08}) => {
  const frame = useCurrentFrame();
  const semente = Math.floor(frame / 2) % 8;
  const shift = interpolate(semente, [0, 7], [0, 70]);
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: opacidade, mixBlendMode: 'overlay'}}>
      <svg width="100%" height="100%">
        <filter id={`grao${semente}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={semente + 1} /></filter>
        <rect width="100%" height="100%" filter={`url(#grao${semente})`} transform={`translate(${shift % 7},${shift % 5})`} />
      </svg>
    </AbsoluteFill>
  );
};
