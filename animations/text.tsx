import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, Easing, spring} from 'remotion';
import {criarAleatorio} from './random';

/** Separa em letras, mas mantém sinais como º, ª e ° grudados na letra anterior (Nº, 1ª). */
export const unidades = (texto: string) =>
  Array.from(texto).reduce<string[]>((acc, c) => {
    if (/[ºª°¹²³]/.test(c) && acc.length) acc[acc.length - 1] += c;
    else acc.push(c);
    return acc;
  }, []);

type Base = {texto: string; start?: number; style?: React.CSSProperties};

/** Letra por letra, com subida e leve rotação (mola). Palavras não quebram no meio. */
export const SplitChars: React.FC<Base & {porLetra?: number; distancia?: number}> = ({texto, start = 0, porLetra = 1.2, distancia = 0.7, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  let indice = 0;
  return (
    <span style={{display: 'inline', ...style}}>
      {texto.split(' ').map((palavra, w) => (
        <React.Fragment key={w}>
          {w > 0 && ' '}
          <span style={{display: 'inline-block', whiteSpace: 'nowrap'}}>
            {unidades(palavra).map((c) => {
              const i = indice++;
              const s = spring({frame: frame - start - i * porLetra, fps, config: {damping: 16, stiffness: 180, mass: 0.6}});
              return (
                <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', padding: '0.14em 0.22em', margin: '-0.14em -0.22em'}}>
                  <span style={{display: 'inline-block', transform: `translateY(${(1 - s) * distancia * 100}%) rotate(${(1 - s) * 8}deg)`, opacity: Math.min(1, s * 1.4)}}>{c}</span>
                </span>
              );
            })}
          </span>
        </React.Fragment>
      ))}
    </span>
  );
};

/** Máquina de escrever com cursor. */
export const Typewriter: React.FC<Base & {cps?: number; cursor?: boolean; corCursor?: string}> = ({texto, start = 0, cps = 22, cursor = true, corCursor = 'currentColor', style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = Math.max(0, Math.floor(((frame - start) / fps) * cps));
  const pisca = Math.floor(frame / (fps / 2)) % 2 === 0;
  return (
    <span style={style}>
      {texto.slice(0, n)}
      {cursor && <span style={{display: 'inline-block', width: '0.08em', height: '1em', marginLeft: '0.05em', verticalAlign: '-0.12em', background: corCursor, opacity: n >= texto.length && !pisca ? 0 : 1}} />}
    </span>
  );
};

/** Decodificação: letras aleatórias (determinísticas) que se resolvem no texto final. */
export const Scramble: React.FC<Base & {duracao?: number; alfabeto?: string}> = ({texto, start = 0, duracao = 24, alfabeto = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*', style}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - start, [0, duracao], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const resolvidas = Math.floor(p * texto.length);
  const rnd = criarAleatorio(Math.floor(frame / 2) + 11);
  return (
    <span style={{fontVariantNumeric: 'tabular-nums', ...style}}>
      {Array.from(texto).map((c, i) => (i < resolvidas || c === ' ' ? c : alfabeto[Math.floor(rnd() * alfabeto.length)]))}
    </span>
  );
};

/** Número que conta até o valor (KPIs, contadores). */
export const Counter: React.FC<{de?: number; ate: number; start?: number; duracao?: number; casas?: number; prefixo?: string; sufixo?: string; style?: React.CSSProperties}> = ({
  de = 0, ate, start = 0, duracao = 30, casas = 0, prefixo = '', sufixo = '', style,
}) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame - start, [0, duracao], [de, ate], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return <span style={{fontVariantNumeric: 'tabular-nums', ...style}}>{prefixo}{v.toLocaleString('pt-BR', {minimumFractionDigits: casas, maximumFractionDigits: casas})}{sufixo}</span>;
};

/** Marca-texto que passa por trás da palavra. */
export const Marker: React.FC<{children: React.ReactNode; cor: string; start?: number; duracao?: number}> = ({children, cor, start = 0, duracao = 14}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - start, [0, duracao], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.35, 1)});
  return (
    <span style={{position: 'relative', display: 'inline-block'}}>
      <span style={{position: 'absolute', left: '-0.08em', right: '-0.08em', bottom: '0.06em', height: '0.42em', background: cor, transformOrigin: 'left', transform: `scaleX(${p})`, zIndex: 0}} />
      <span style={{position: 'relative', zIndex: 1}}>{children}</span>
    </span>
  );
};
