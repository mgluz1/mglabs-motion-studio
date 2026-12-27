import {Easing, interpolate} from 'remotion';
import type {Brand} from '../brands';

/** Curva cúbica a partir dos tokens da marca (ex.: brand.movimento.entrada). */
export const curva = (b: number[]) => Easing.bezier(b[0], b[1], b[2], b[3]);

/** Progresso 0→1 entre start e start+dur (em quadros), com a curva da marca. */
export const progresso = (frame: number, start: number, dur: number, ease: (t: number) => number = (t) => t) =>
  interpolate(frame, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

/** Atraso em quadros para o i-ésimo item, a partir de atrasoPorItemMs da marca. */
export const atrasoItem = (brand: Brand, i: number, fps: number) =>
  Math.round(((brand.movimento.atrasoPorItemMs || 0) / 1000) * fps * i);

/** Quadros a partir de milissegundos. */
export const ms = (valor: number, fps: number) => Math.round((valor / 1000) * fps);
