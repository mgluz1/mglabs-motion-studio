import React from 'react';
import type {Brand} from '../../brands';
import {familia} from '../BrandFonts';
import {Counter} from '../../animations/text';
import {Surge} from '../../animations/reveal';

/** Cartão de indicador: rótulo + número que conta. Use só números reais ou [CONFIRMAR]. */
export const Kpi: React.FC<{brand: Brand; rotulo: string; valor: number | string; sufixo?: string; start?: number; largura: number}> = ({
  brand, rotulo, valor, sufixo = '', start = 0, largura,
}) => (
  <Surge brand={brand} start={start}>
    <div style={{width: largura, padding: largura * 0.08, borderRadius: largura * 0.06, background: brand.cores.superficie, border: `1px solid ${brand.cores.fio}`}}>
      <div style={{fontFamily: familia(brand, 'mono'), fontSize: largura * 0.06, textTransform: 'uppercase', letterSpacing: '0.08em', color: brand.cores.secundario}}>{rotulo}</div>
      <div style={{fontFamily: familia(brand, 'corpo'), fontWeight: 600, fontSize: largura * 0.2, color: brand.cores.texto, marginTop: largura * 0.03}}>
        {typeof valor === 'number' ? <Counter ate={valor} start={start + 4} sufixo={sufixo} /> : valor}
      </div>
    </div>
  </Surge>
);
