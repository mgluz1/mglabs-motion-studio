import React from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import {ruido} from './random';

/**
 * Câmera 3D em "mostradores": dolly (aproximar), órbita (girar em Y), inclinação (X), pan e rolagem.
 * Ideia de vocabulário de câmera inspirada no klik-anim (lido, não copiado). Tudo interpolado pelo quadro.
 */
export type Chave3D = {f: number; dolly?: number; orbita?: number; inclina?: number; x?: number; y?: number; rola?: number};

const valor = (keys: Chave3D[], frame: number, campo: keyof Omit<Chave3D, 'f'>, padrao: number, ease: (t: number) => number) => {
  const ks = keys.filter((k) => k[campo] !== undefined);
  if (!ks.length) return padrao;
  return interpolate(frame, ks.map((k) => k.f), ks.map((k) => k[campo] as number), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
};

export const Camera3D: React.FC<{keys: Chave3D[]; perspectiva?: number; ease?: (t: number) => number; children: React.ReactNode}> = ({
  keys, perspectiva = 1600, ease = Easing.bezier(0.45, 0, 0.2, 1), children,
}) => {
  const frame = useCurrentFrame();
  const v = (c: keyof Omit<Chave3D, 'f'>, d: number) => valor(keys, frame, c, d, ease);
  const t = `translate3d(${v('x', 0)}px, ${v('y', 0)}px, ${v('dolly', 0)}px) rotateX(${v('inclina', 0)}deg) rotateY(${v('orbita', 0)}deg) rotateZ(${v('rola', 0)}deg)`;
  return (
    <div style={{position: 'absolute', inset: 0, perspective: perspectiva, perspectiveOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: t}}>{children}</div>
    </div>
  );
};

/** Câmera na mão: tremor orgânico determinístico (mesma semente = mesmo vídeo). */
export const Handheld: React.FC<{forca?: number; velocidade?: number; semente?: number; children: React.ReactNode}> = ({forca = 6, velocidade = 0.04, semente = 3, children}) => {
  const frame = useCurrentFrame();
  const x = ruido(frame * velocidade, semente) * forca * 2;
  const y = ruido(frame * velocidade, semente + 17) * forca * 2;
  const r = ruido(frame * velocidade * 0.7, semente + 41) * forca * 0.12;
  return <div style={{position: 'absolute', inset: 0, transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(1.02)`}}>{children}</div>;
};

/** Troca de foco: desfoca o fundo e foca a frente (ou o contrário) entre a e b. */
export const useRackFocus = (a: number, b: number, maxBlur = 14) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return {frente: `blur(${(1 - p) * maxBlur}px)`, fundo: `blur(${p * maxBlur}px)`};
};

/** Inclinação 3D suave para mockups (cartão, celular, janela) com sombra que acompanha. */
export const Tilt3D: React.FC<{rx: number; ry: number; children: React.ReactNode; sombra?: boolean}> = ({rx, ry, children, sombra = true}) => (
  <div style={{perspective: 1400, display: 'inline-block'}}>
    <div style={{transform: `rotateX(${rx}deg) rotateY(${ry}deg)`, transformStyle: 'preserve-3d',
      filter: sombra ? `drop-shadow(${-ry * 1.6}px ${30 + rx * 1.2}px 40px rgba(0,0,0,0.28))` : undefined}}>{children}</div>
  </div>
);
