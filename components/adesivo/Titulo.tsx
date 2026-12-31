import React from 'react';
import {useVideoConfig} from 'remotion';
import type {Brand} from '../../brands';
import {familia} from '../BrandFonts';
import {Lanca} from '../../animations/lanca';

/**
 * Título lançado palavra por palavra. Marcação no texto:
 * *serifa itálica* para o complemento, [caixa] para a palavra em bloco inclinado, \n para quebrar a linha.
 */
export const TituloAdesivo: React.FC<{
  brand: Brand; texto: string; em: number; tam: number; cor: string; enfase: string; caixa?: [string, string];
  /** Quadros entre palavras; ou um quadro fixo por linha em `linhas`. */
  passo?: number; linhas?: number[]; alinha?: 'left' | 'center'; peso?: number;
}> = ({brand, texto, em, tam, cor, enfase, caixa = ['#121110', '#fff'], passo, linhas, alinha = 'left', peso = 800}) => {
  const {fps} = useVideoConfig();
  const p = passo ?? fps * 0.075;
  let n = 0;
  let serifa = false;
  let bloco = false;
  return (
    <div style={{fontFamily: familia(brand, 'corpo'), fontWeight: peso, fontSize: tam, lineHeight: 1, letterSpacing: '-0.05em', color: cor}}>
      {texto.split('\n').map((linha, l) => {
        if (linhas?.[l] !== undefined) n = 0;
        const base = linhas?.[l] ?? em;
        return (
          <div key={l} style={{display: 'flex', justifyContent: alinha === 'center' ? 'center' : 'flex-start', gap: '0.23em', whiteSpace: 'nowrap', alignItems: 'baseline'}}>
            {linha.split(' ').filter(Boolean).map((w, i) => {
              if (w.startsWith('*')) serifa = true;
              if (w.startsWith('[')) bloco = true;
              const estilo: React.CSSProperties = serifa
                ? {fontFamily: familia(brand, 'enfase'), fontStyle: 'italic', fontWeight: brand.fontes.enfase ? 400 : 800, WebkitTextStroke: brand.fontes.enfase ? `0.018em ${enfase}` : undefined, letterSpacing: '-0.035em', color: enfase, fontSize: '1.14em', lineHeight: 0.94}
                : bloco ? {background: caixa[0], color: caixa[1], padding: '0.04em 0.2em 0.1em', borderRadius: '0.12em', transform: 'rotate(-3deg)', display: 'inline-block'} : {};
              if (/\*[.,!?]?$/.test(w) && w.length > 1) serifa = false;
              if (/\][.,!?]?$/.test(w)) bloco = false;
              const q = base + n++ * p;
              return (
                <Lanca key={i} em={q} de={{y: tam * 1.25, rot: i % 2 ? 7 : -7, escala: 0.86}} hz={2.9} amort={0.62} style={{transformOrigin: '50% 90%'}}>
                  <span style={{display: 'inline-block', ...estilo}}>{w.replace(/[*[\]]/g, '')}</span>
                </Lanca>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
