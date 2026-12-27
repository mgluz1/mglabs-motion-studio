import React from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import type {Brand} from '../../brands';
import {familia} from '../BrandFonts';

export type ItemFeed = {titulo: string; tipo: string; dominio?: string; capa?: string};

/**
 * Tela genérica de app de coleção (feed em duas colunas com capa, tipo e título),
 * desenhada em código com os tokens da marca. Serve para qualquer app de lista/salvos.
 */
export const FeedApp: React.FC<{brand: Brand; itens: ItemFeed[]; tipos: string[]; tipoAtivo?: string; rolagem?: number; largura: number; simbolo?: string; busca?: string; start?: number}> = ({
  brand, itens, tipos, tipoAtivo, rolagem = 0, largura, simbolo, busca = 'Buscar itens…', start = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = largura / 390; // tela de referência de 390 px
  const visiveis = tipoAtivo ? itens.filter((i) => i.tipo === tipoAtivo) : itens;
  const corpo = familia(brand, 'corpo');
  return (
    <div style={{position: 'absolute', inset: 0, background: brand.cores.fundo, fontFamily: corpo, overflow: 'hidden'}}>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, zIndex: 2, background: brand.cores.fundo, padding: `${46 * s}px ${14 * s}px ${8 * s}px`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10 * s}}>
          {simbolo && <Img src={staticFile(simbolo)} style={{width: 34 * s, height: 34 * s, objectFit: 'contain'}} />}
          <div style={{flex: 1, height: 38 * s, borderRadius: 99, background: '#f0efed', display: 'flex', alignItems: 'center', padding: `0 ${14 * s}px`, color: brand.cores.secundario, fontSize: 14 * s}}>⌕&nbsp; {busca}</div>
        </div>
        <div style={{display: 'flex', gap: 8 * s, marginTop: 12 * s}}>
          {tipos.map((t) => {
            const ativo = t === (tipoAtivo ?? tipos[0]);
            return (
              <div key={t} style={{padding: `${7 * s}px ${12 * s}px`, borderRadius: 99, fontSize: 13 * s, whiteSpace: 'nowrap', fontWeight: 500,
                background: ativo ? brand.cores.primaria : '#f0efed', color: ativo ? '#fff' : brand.cores.texto}}>{t}</div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', top: 120 * s - rolagem * s, left: 14 * s, right: 14 * s, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 * s}}>
        {visiveis.map((it, i) => {
          const e = spring({frame: frame - start - i * 3, fps, config: {damping: 14, stiffness: 170}});
          return (
            <div key={it.titulo} style={{borderRadius: 14 * s, background: brand.cores.superficie, border: `1px solid ${brand.cores.fio}`, overflow: 'hidden',
              transform: `translateY(${(1 - e) * 30 * s}px) scale(${0.94 + e * 0.06})`, opacity: interpolate(e, [0, 0.6], [0, 1], {extrapolateRight: 'clamp'})}}>
              {it.capa && <Img src={staticFile(it.capa)} style={{width: '100%', height: 110 * s, objectFit: 'cover', display: 'block'}} />}
              <div style={{padding: `${8 * s}px ${10 * s}px ${10 * s}px`}}>
                <div style={{fontSize: 10.5 * s, color: brand.cores.primaria2, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em'}}>{it.tipo}</div>
                <div style={{fontSize: 13.5 * s, fontWeight: 600, color: brand.cores.texto, lineHeight: 1.2, marginTop: 3 * s}}>{it.titulo}</div>
                {it.dominio && <div style={{fontSize: 11 * s, color: brand.cores.secundario, marginTop: 4 * s}}>{it.dominio}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
