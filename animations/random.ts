/** PRNG determinístico (mulberry32). Nunca use Math.random() em vídeo: cada render tem que sair igual. */
export const criarAleatorio = (semente: number) => {
  let a = semente >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Ruído suave 1D determinístico (para câmera na mão, tremor de luz). */
export const ruido = (x: number, semente = 1) => {
  const i = Math.floor(x);
  const f = x - i;
  const h = (n: number) => criarAleatorio(n * 9973 + semente * 7919)();
  const u = f * f * (3 - 2 * f);
  return h(i) * (1 - u) + h(i + 1) * u - 0.5;
};
