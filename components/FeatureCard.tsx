import React from 'react';
import type {Brand} from '../brands';
import {familia} from './BrandFonts';

export const FeatureCard: React.FC<{brand: Brand; numero: string; titulo: string; texto?: string; largura: number}> = ({brand, numero, titulo, texto, largura}) => (
  <div style={{width: largura, padding: largura * 0.07, background: brand.cores.superficie, border: `1px solid ${brand.cores.fio}`, borderRadius: 18, boxShadow: '6px 6px 0 0 ' + brand.cores.primaria}}>
    <div style={{fontFamily: familia(brand, 'mono'), fontSize: largura * 0.045, color: brand.cores.secundario}}>{numero}</div>
    <div style={{fontFamily: familia(brand, 'corpo'), fontSize: largura * 0.085, fontWeight: 600, letterSpacing: '-0.02em', color: brand.cores.texto, marginTop: largura * 0.03}}>{titulo}</div>
    {texto && <div style={{fontFamily: familia(brand, 'corpo'), fontSize: largura * 0.05, lineHeight: 1.4, color: brand.cores.secundario, marginTop: largura * 0.025}}>{texto}</div>}
  </div>
);
