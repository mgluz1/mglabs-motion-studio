import React, {useId} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Tremor de rabisco (linha que nunca para), do estilo Vida em Rascunho.
 * Envolva qualquer PNG/SVG de traço preto. Escrito por Miguel em dez/2026 e trazido para a biblioteca.
 */
export const Tremor: React.FC<{children: React.ReactNode; forca?: number; porSegundo?: number; versoes?: number}> = ({
  children, forca = 5, porSegundo = 10, versoes = 3,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const id = 'tremor' + useId().replace(/:/g, '');
  const versao = Math.floor((frame * porSegundo) / fps) % versoes;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={2} seed={versao * 7 + 1} result="ruido" />
          <feDisplacementMap in="SourceGraphic" in2="ruido" scale={forca} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div style={{position: 'absolute', inset: 0, filter: `url(#${id})`}}>{children}</div>
    </div>
  );
};
