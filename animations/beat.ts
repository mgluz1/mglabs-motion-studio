/**
 * Grade de batidas: cortes e impactos caem na música, não no "acho que é aqui".
 * Inspirado na ideia de grade b(n) vista em skills de motion reel; implementação própria.
 */
export type Grade = {bpm: number; fps: number; inicio?: number};

export const quadrosPorBatida = ({bpm, fps}: Grade) => (60 / bpm) * fps;

/** Quadro da n-ésima batida (n pode ser fracionário: 0.5 = colcheia). */
export const b = (g: Grade, n: number) => Math.round((g.inicio ?? 0) + n * quadrosPorBatida(g));

/** Compasso → quadro (4 batidas por compasso). */
export const compasso = (g: Grade, n: number) => b(g, n * 4);

/** Pulso 1→0 que decai a cada batida (para escalar, brilhar ou tremer no tempo). */
export const pulso = (g: Grade, frame: number, decaimento = 6) => {
  const qpb = quadrosPorBatida(g);
  const fase = (frame - (g.inicio ?? 0)) / qpb;
  if (fase < 0) return 0;
  const dentro = (fase - Math.floor(fase)) * qpb;
  return Math.exp(-dentro / decaimento);
};

/** Duração em quadros de n batidas. */
export const batidas = (g: Grade, n: number) => Math.round(n * quadrosPorBatida(g));
