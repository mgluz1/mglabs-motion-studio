import React from 'react';
import {useVideoConfig} from 'remotion';
import type {Brand} from '../brands';
import {RevealLinha} from '../animations/reveal';
import {atrasoItem} from '../animations/easing';
import {familia} from './BrandFonts';

/** Título palavra por palavra, com máscara. Palavras entre *asteriscos* ganham a fonte editorial e a cor primária. */
export const KineticTitle: React.FC<{brand: Brand; texto: string; start?: number; tamanho: number; cor?: string; escuro?: boolean; alinhamento?: 'left' | 'center'}> = ({
  brand, texto, start = 0, tamanho, cor, escuro = false, alinhamento = 'left',
}) => {
  // No fundo escuro, o destaque usa a cor clara da marca para manter o contraste.
  const corEnfase = escuro ? brand.cores.destaque : brand.cores.primaria2;
  const {fps} = useVideoConfig();
  const palavras = texto.split(/\s+/).filter(Boolean);
  return (
    <div style={{fontFamily: familia(brand, 'corpo'), fontSize: tamanho, lineHeight: 1.02, letterSpacing: '-0.035em', color: cor ?? brand.cores.texto, textAlign: alinhamento, fontWeight: 500}}>
      {palavras.map((p, i) => {
        const enfase = p.startsWith('*') && p.replace(/[.,!?]$/, '').endsWith('*');
        const limpa = p.replace(/\*/g, '');
        return (
          <React.Fragment key={i}>
            <RevealLinha brand={brand} start={start + atrasoItem(brand, i, fps)}>
              <span style={enfase ? {fontFamily: familia(brand, 'titulo'), fontStyle: 'italic', fontWeight: 400, color: corEnfase} : undefined}>{limpa}</span>
            </RevealLinha>{' '}
          </React.Fragment>
        );
      })}
    </div>
  );
};
