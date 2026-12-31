import React, {useId} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Movimento "adesivo": peças lançadas em cena com mola, rotação e borrão na direção da velocidade.
 * Tudo é função pura do quadro. O borrão vem da velocidade real da peça, então some sozinho quando ela para.
 */

/** Mola analítica 0→1 (t em segundos). `hz` = rapidez, `amort` < 1 passa do ponto e volta. */
export const mola = (t: number, hz = 2.7, amort = 0.58) => {
  if (t <= 0) return 0;
  const w = 2 * Math.PI * hz;
  const wd = w * Math.sqrt(1 - amort * amort);
  return 1 - Math.exp(-amort * w * t) * (Math.cos(wd * t) + ((amort * w) / wd) * Math.sin(wd * t));
};

/** Impulso que nasce em 0, balança e morre: para reagir a uma batida ou a um impacto. */
export const tranco = (t: number, hz = 3, decai = 6) => (t <= 0 ? 0 : Math.sin(2 * Math.PI * hz * t) * Math.exp(-decai * t));

export type Pose = {x?: number; y?: number; rot?: number; escala?: number};

const Borrao: React.FC<{dx: number; dy: number; id: string}> = ({dx, dy, id}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <filter id={id} x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation={`${dx.toFixed(2)} ${dy.toFixed(2)}`} />
    </filter>
  </svg>
);

const useFiltro = (vx: number, vy: number, forca: number, teto: number) => {
  const id = `b${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const dx = Math.min(teto, Math.abs(vx) * forca);
  const dy = Math.min(teto, Math.abs(vy) * forca);
  const ativo = dx + dy > 0.8;
  return {id, dx, dy, ativo};
};

/** Lança uma peça da pose `de` para o lugar dela, a partir do quadro `em`. `sai` = quadro em que ela vai embora para `para`. */
export const Lanca: React.FC<{
  em: number; de?: Pose; sai?: number; para?: Pose; fica?: Pose; hz?: number; amort?: number;
  /** Balanço parado, em px e graus: mantém a peça viva depois de pousar. */
  boia?: number; fase?: number; style?: React.CSSProperties; children: React.ReactNode;
}> = ({em, de = {y: 260, rot: -10, escala: 0.8}, sai, para = {y: -400}, fica = {}, hz, amort, boia = 0, fase = 0, style, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pose = (q: number) => {
    const p = mola((q - em) / fps, hz, amort);
    const s = sai === undefined ? 0 : Math.min(1, Math.max(0, (q - sai) / (fps * 0.2))) ** 2.4;
    const v = (k: 'x' | 'y' | 'rot') => (de[k] ?? 0) * (1 - p) + (fica[k] ?? 0) * p + (para[k] ?? 0) * s;
    const t = q / fps + fase;
    return {
      x: v('x') + Math.sin(t * 1.9) * boia * 0.4,
      y: v('y') + Math.sin(t * 2.6 + 1) * boia,
      rot: v('rot') + Math.sin(t * 2.1 + 2) * boia * 0.13,
      escala: ((de.escala ?? 1) * (1 - p) + (fica.escala ?? 1) * p) * (1 + ((para.escala ?? 1) - 1) * s),
      s,
    };
  };
  const a = pose(f);
  const ant = pose(f - 1);
  const {id, dx, dy, ativo} = useFiltro(a.x - ant.x, a.y - ant.y, 0.32 * (fps / 60), 26);
  if (f < em || a.s >= 1) return <div style={{...style, visibility: 'hidden'}}>{children}</div>;
  return (
    <div style={{...style, transform: `translate(${a.x}px, ${a.y}px) rotate(${a.rot}deg) scale(${Math.max(0, a.escala)})`, opacity: Math.min(1, (f - em + 1) / (fps * 0.06)), filter: ativo ? `url(#${id})` : undefined}}>
      {ativo && <Borrao id={id} dx={dx} dy={dy} />}
      {children}
    </div>
  );
};

export type Corte = 'zoom' | 'esq' | 'dir' | 'cima' | 'baixo' | 'seco';

/**
 * Cena com câmera: entra ainda em movimento, deriva devagar e sai com antecipação.
 * O corte seco fica escondido no pico de velocidade. O fundo anda menos que o conteúdo (paralaxe).
 */
export const Cena: React.FC<{dur: number; entra?: Corte; sai?: Corte; fundo: React.ReactNode; deriva?: number; children: React.ReactNode}> = ({
  dur, entra = 'zoom', sai = 'zoom', fundo, deriva = 0.03, children,
}) => {
  const f = useCurrentFrame();
  const {fps, width: w, height: h} = useVideoConfig();
  const dir = (c: Corte): [number, number] => (c === 'esq' ? [-1, 0] : c === 'dir' ? [1, 0] : c === 'cima' ? [0, -1] : c === 'baixo' ? [0, 1] : [0, 0]);
  const cam = (q: number) => {
    const e = Math.exp(-Math.max(0, q) / (fps * 0.075));
    const n = fps * 0.17;
    const s = Math.min(1, Math.max(0, (q - (dur - n)) / n)) ** 3;
    const recuo = Math.sin(Math.PI * Math.min(1, Math.max(0, (q - (dur - n * 2)) / n))) * 0.018;
    const [ex, ey] = dir(entra);
    const [sx, sy] = dir(sai);
    return {
      x: -ex * w * 0.42 * e + sx * w * 0.5 * s,
      y: -ey * h * 0.5 * e + sy * h * 0.6 * s,
      z: (1 + deriva * (q / dur)) * (1 + (entra === 'zoom' ? 0.42 * e : 0)) * (1 + (sai === 'zoom' ? 0.75 * s : 0)) * (sai === 'seco' ? 1 : 1 - recuo),
      s: sai === 'zoom' ? s : 0,
    };
  };
  const a = cam(f);
  const ant = cam(f - 1);
  const {id, dx, dy, ativo} = useFiltro(a.x - ant.x, a.y - ant.y, 0.3 * (fps / 60), 40);
  const rot = Math.sin((f / fps) * 0.9) * 0.25;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${a.x * 0.22}px, ${a.y * 0.22}px) scale(${1.32 * (1 + (a.z - 1) * 0.6)})`}}>{fundo}</AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${a.x}px, ${a.y}px) rotate(${rot}deg) scale(${a.z})`, filter: ativo ? `url(#${id})` : undefined}}>
        {ativo && <Borrao id={id} dx={dx} dy={dy} />}
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
