import React from 'react';
import {Img, staticFile} from 'remotion';
import type {Brand} from '../../brands';
import {familia} from '../BrandFonts';

export const TINTA = '#121110';

const TRACOS = {
  link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.700 1.700M14 11a5 5 0 0 0-7.500-.5l-3 3a5 5 0 0 0 7 7l1.700-1.700',
  busca: 'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M16.200 16.200L21 21',
  certo: 'M4.500 12.500L10 18L20 6.500',
  sino: 'M6 9a6 6 0 0 1 12 0c0 6 2.500 7.500 2.500 7.500h-17S6 15 6 9M10 20.500a2.200 2.200 0 0 0 4 0',
  seta: 'M7 17L17 7M8 7h9v9',
  mais: 'M12 5v14M5 12h14',
  fechar: 'M6 6L18 18M18 6L6 18',
  codigo: 'M8 6L2.500 12L8 18M16 6L21.500 12L16 18',
  texto: 'M4 6h16M4 11h16M4 16h10',
  play: 'M7 4.500L19.500 12L7 19.500Z',
};
export type NomeIcone = keyof typeof TRACOS;

export const Icone: React.FC<{nome: NomeIcone; tam: number; cor?: string; peso?: number}> = ({nome, tam, cor = 'currentColor', peso = 2.2}) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth={peso} strokeLinecap="round" strokeLinejoin="round" style={{display: 'block', flexShrink: 0}}><path d={TRACOS[nome]} /></svg>
);

export const LogoX: React.FC<{tam: number; cor?: string}> = ({tam, cor = '#fff'}) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" style={{display: 'block', flexShrink: 0}}><path fill={cor} d="M18.901 1.153h3.680l-8.040 9.190L24 22.846h-7.406l-5.800-7.584-6.638 7.584H.474l8.600-9.830L0 1.154h7.594l5.243 6.932ZM17.610 20.644h2.039L6.486 3.240H4.298Z" /></svg>
);

export const AdesivoX: React.FC<{tam: number}> = ({tam}) => (
  <div style={{width: tam, height: tam, borderRadius: tam * 0.2, background: '#050505', display: 'grid', placeItems: 'center'}}><LogoX tam={tam * 0.56} /></div>
);

export const AdesivoPasta: React.FC<{tam: number; cor?: string}> = ({tam, cor = '#FED45E'}) => (
  <svg width={tam} height={tam} viewBox="0 0 160 160" style={{display: 'block'}}>
    <path d="M6 24Q6 12 18 12H54Q62 12 66 20L71 30H140Q152 30 152 42V60H6Z" fill={cor} />
    <rect x="20" y="42" width="120" height="40" rx="6" fill="#fff" />
    <path d="M6 66Q6 56 16 56H144Q154 56 154 66V138Q154 150 142 150H18Q6 150 6 138Z" fill={cor} />
    <path d="M58 86L36 104L58 122M102 86L124 104L102 122M88 80L72 128" fill="none" stroke={TINTA} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const AdesivoTexto: React.FC<{brand: Brand; texto: string; tam: number; fundo?: string; cor?: string}> = ({brand, texto, tam, fundo = '#DCB5FF', cor = TINTA}) => (
  <div style={{background: fundo, color: cor, borderRadius: tam * 0.55, padding: `${tam * 0.62}px ${tam * 0.72}px`, fontFamily: familia(brand, 'corpo'), fontWeight: 800, fontSize: tam, lineHeight: 1, letterSpacing: '-0.04em', whiteSpace: 'nowrap'}}>{texto}</div>
);

/** A bolha da arte do Miguel: vidro verde-menta com contorno e brilhos. */
export const Bolha: React.FC<{d: number; amassa?: number; /** Só o conteúdo, sem o vidro. */ vazia?: boolean; children?: React.ReactNode}> = ({d, amassa = 0, vazia, children}) => (
  <div style={{position: 'relative', width: d, height: d, transform: `scale(${1 + amassa}, ${1 - amassa})`}}>
    {!vazia && <svg width={d} height={d} viewBox="0 0 820 820" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <circle cx="410" cy="410" r="408" fill="#C5FBDA" stroke={TINTA} strokeWidth="5" />
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="19">
        <path d="M74 274A364 364 0 0 1 289 68" /><path d="M774 472A370 370 0 0 1 741 562" /><path d="M514 766A371 371 0 0 1 368 785" />
      </g>
    </svg>}
    {children}
  </div>
);

/** Capas ilustradas dos exemplos (desenho próprio, sem imagem de terceiros). */
export type Capa = 'diagrama' | 'video' | 'terminal' | 'grade' | 'ramos' | 'texto';
export const CapaDesenho: React.FC<{tipo: Capa; fundo: string}> = ({tipo, fundo}) => {
  const t = {fill: 'none', stroke: TINTA, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" style={{display: 'block', width: '100%', height: '100%', background: fundo}}>
      {tipo === 'diagrama' && <g {...t}>
        <path d="M38 62C70 58 98 60 118 60C120 80 119 98 117 112C90 115 60 113 39 113C36 96 37 78 38 62Z" fill="#fff" />
        <path d="M204 40C232 24 280 30 284 58C286 86 236 94 210 80C194 70 192 50 204 40Z" fill="#C5FBDA" />
        <path d="M242 118L284 144L240 170L200 143Z" fill="#fff" />
        <path d="M122 80C146 62 164 58 188 60M174 48L190 60L176 74M122 100C146 128 164 140 192 143M180 130L194 143L179 155" />
        <path d="M56 80H98M56 95H84" strokeWidth={5} />
      </g>}
      {tipo === 'video' && <g>
        <rect x="58" y="34" width="204" height="122" rx="18" fill="#fff" stroke={TINTA} strokeWidth="6" />
        <path d="M138 66L192 95L138 124Z" fill={TINTA} stroke={TINTA} strokeWidth="8" strokeLinejoin="round" />
        <path d="M80 142H240" stroke="#ddd" strokeWidth="6" strokeLinecap="round" /><path d="M80 142H150" stroke={TINTA} strokeWidth="6" strokeLinecap="round" />
      </g>}
      {tipo === 'terminal' && <g>
        <rect x="42" y="28" width="236" height="134" rx="16" fill={TINTA} />
        <path d="M70 66L92 84L70 102" fill="none" stroke="#01C77C" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M106 102H168M70 130H226" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      </g>}
      {tipo === 'grade' && <g {...t}>
        <rect x="54" y="32" width="92" height="126" rx="10" fill="#fff" /><rect x="160" y="32" width="106" height="56" rx="10" fill="#fff" /><rect x="160" y="102" width="46" height="56" rx="10" fill="#fff" /><rect x="220" y="102" width="46" height="56" rx="10" fill={TINTA} />
      </g>}
      {tipo === 'ramos' && <g {...t}>
        <path d="M64 138H256M104 138C140 138 130 62 168 62H256" /><circle cx="104" cy="138" r="14" fill="#fff" /><circle cx="196" cy="62" r="14" fill="#fff" /><circle cx="216" cy="138" r="14" fill={TINTA} />
      </g>}
      {tipo === 'texto' && <g {...t} strokeWidth={9}>
        <rect x="84" y="22" width="152" height="150" rx="12" fill="#fff" strokeWidth={6} /><path d="M108 56H190M108 84H212M108 108H212M108 132H172" />
      </g>}
    </svg>
  );
};

/** `imagem` (caminho em assets/) troca o desenho por uma capa real; `aspecto` é largura/altura dela. */
export type Item = {titulo: string; dominio: string; tipo: string; cor: string; capa: Capa; fundo: string; imagem?: string; aspecto?: number};

export const CapaItem: React.FC<{item: Item}> = ({item}) => (item.imagem
  ? <Img src={staticFile(item.imagem)} style={{display: 'block', width: '100%', height: '100%', objectFit: 'cover'}} />
  : <CapaDesenho tipo={item.capa} fundo={item.fundo} />);

/** Capa solta com borda branca, como um adesivo recortado. */
export const AdesivoCapa: React.FC<{item: Item; largura: number}> = ({item, largura: l}) => (
  <div style={{width: l, height: l / (item.aspecto ?? 1.78), borderRadius: l * 0.07, overflow: 'hidden', border: `${Math.max(7, l * 0.035)}px solid #fff`, boxShadow: `0 0 0 4px ${TINTA}`, background: '#fff', boxSizing: 'border-box'}}><CapaItem item={item} /></div>
);

/** Cartão de item do app: capa, título, domínio e tipo, como no ItemCard do produto. */
export const CartaoItem: React.FC<{brand: Brand; item: Item; largura: number; contorno?: boolean; brilho?: number}> = ({brand, item, largura: l, contorno = true}) => (
  <div style={{width: l, borderRadius: l * 0.07, overflow: 'hidden', background: '#fff', color: '#1c1917', border: contorno ? `${Math.max(3, l * 0.009)}px solid ${TINTA}` : '1px solid rgba(0,0,0,.08)', fontFamily: familia(brand, 'corpo')}}>
    <div style={{height: item.imagem && item.aspecto ? l / item.aspecto : l * 0.56}}><CapaItem item={item} /></div>
    <div style={{padding: `${l * 0.055}px ${l * 0.06}px ${l * 0.06}px`}}>
      <div style={{fontWeight: 650, fontSize: l * 0.076, lineHeight: 1.16, letterSpacing: '-0.025em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{item.titulo}</div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: l * 0.03, fontSize: l * 0.056, color: '#57534e'}}>
        <span>{item.dominio}</span>
        <Etiqueta tipo={item.tipo} cor={item.cor} tam={l * 0.056} />
      </div>
    </div>
  </div>
);

export const Etiqueta: React.FC<{tipo: string; cor: string; tam: number}> = ({tipo, cor, tam}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: tam * 0.4, color: '#1c1917', fontWeight: 600, fontSize: tam}}>
    <span style={{width: tam * 0.62, height: tam * 0.62, borderRadius: 99, background: cor}} />{tipo}
  </span>
);
