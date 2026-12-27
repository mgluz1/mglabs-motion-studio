import React from 'react';
import type {Brand} from '../brands';
import {familia} from './BrandFonts';

/** Rótulo em mono caixa-alta (padrão MGLabs e painel-halftone). */
export const Label: React.FC<{brand: Brand; children: React.ReactNode; tamanho?: number; cor?: string}> = ({brand, children, tamanho = 22, cor}) => (
  <div style={{fontFamily: familia(brand, 'mono'), fontSize: tamanho, letterSpacing: '0.08em', textTransform: 'uppercase', color: cor ?? brand.cores.secundario}}>{children}</div>
);
