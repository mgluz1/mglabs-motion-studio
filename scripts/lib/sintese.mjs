/**
 * Síntese de áudio em Node puro: trilhas e efeitos nossos, sem amostras de terceiros.
 * Tudo determinístico (PRNG com semente), então o mesmo comando gera o mesmo WAV.
 */
export const SR = 44100;

export const prng = (semente) => {
  let a = semente >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

export const criarBuffer = (seg) => ({L: new Float32Array(Math.ceil(seg * SR)), R: new Float32Array(Math.ceil(seg * SR))});

const somar = (buf, inicio, amostras, ganho = 1, pan = 0) => {
  const i0 = Math.round(inicio * SR);
  const gl = ganho * Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = ganho * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < amostras.length; i++) {
    const j = i0 + i;
    if (j < 0 || j >= buf.L.length) continue;
    buf.L[j] += amostras[i] * gl;
    buf.R[j] += amostras[i] * gr;
  }
};

/* ---------- instrumentos ---------- */
export const kick = (dur = 0.45) => {
  const n = Math.round(dur * SR); const o = new Float32Array(n); let fase = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; const f = 45 + 95 * Math.exp(-t * 28); fase += (2 * Math.PI * f) / SR; o[i] = Math.sin(fase) * Math.exp(-t * 7) + (i < 60 ? (1 - i / 60) * 0.4 : 0); }
  return o;
};
export const hat = (r, dur = 0.06) => {
  const n = Math.round(dur * SR); const o = new Float32Array(n); let prev = 0;
  for (let i = 0; i < n; i++) { const w = r() * 2 - 1; o[i] = (w - prev) * Math.exp((-i / SR) * 70); prev = w; }
  return o;
};
export const clap = (r, dur = 0.22) => {
  const n = Math.round(dur * SR); const o = new Float32Array(n); let lp = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; const w = r() * 2 - 1; lp += 0.35 * (w - lp); const env = Math.exp(-t * 18) * (t < 0.03 ? 0.6 + 0.4 * Math.sin(t * 600) : 1); o[i] = (w - lp) * env; }
  return o;
};
export const nota = (freq, dur, {tipo = 'saw', ataque = 0.005, decai = 3, brilho = 1} = {}) => {
  const n = Math.round(dur * SR); const o = new Float32Array(n); let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR; const ph = freq * t;
    let v = 0;
    if (tipo === 'saw') for (let h = 1; h <= 8; h++) v += Math.sin(2 * Math.PI * ph * h) / h;
    else if (tipo === 'piano') v = Math.sin(2 * Math.PI * ph) + 0.4 * Math.sin(4 * Math.PI * ph) * Math.exp(-t * 4) + 0.15 * Math.sin(6 * Math.PI * ph) * Math.exp(-t * 8);
    else if (tipo === 'pad') v = Math.sin(2 * Math.PI * ph) + 0.5 * Math.sin(2 * Math.PI * ph * 1.003) + 0.3 * Math.sin(4 * Math.PI * ph * 0.998);
    else v = Math.sin(2 * Math.PI * ph);
    lp += Math.min(1, 0.08 * brilho) * (v - lp);
    const env = Math.min(1, t / ataque) * Math.exp(-t * decai) * Math.min(1, (dur - t) / 0.02);
    o[i] = (tipo === 'saw' ? lp : v) * env;
  }
  return o;
};

/* ---------- efeitos sonoros ---------- */
export const whoosh = (r, dur = 0.7) => {
  const n = Math.round(dur * SR); const o = new Float32Array(n); let a = 0, b = 0;
  for (let i = 0; i < n; i++) { const t = i / dur / SR; const w = r() * 2 - 1; const k = 0.02 + 0.25 * Math.sin(Math.PI * t); a += k * (w - a); b += k * (a - b); o[i] = b * Math.sin(Math.PI * t) ** 2 * 2.2; }
  return o;
};
export const impacto = (r, dur = 1.6) => {
  const n = Math.round(dur * SR); const o = new Float32Array(n); let fase = 0, lp = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; const f = 38 + 60 * Math.exp(-t * 12); fase += (2 * Math.PI * f) / SR; const w = r() * 2 - 1; lp += 0.05 * (w - lp); o[i] = Math.sin(fase) * Math.exp(-t * 2.4) + lp * 3 * Math.exp(-t * 6); }
  return o;
};
export const riser = (r, dur = 2) => {
  const n = Math.round(dur * SR); const o = new Float32Array(n); let fase = 0, a = 0;
  for (let i = 0; i < n; i++) { const t = i / SR / dur; const f = 120 + 900 * t * t; fase += (2 * Math.PI * f) / SR; const w = r() * 2 - 1; a += (0.02 + 0.3 * t) * (w - a); o[i] = (Math.sin(fase) * 0.3 + a * 1.2) * t * t; }
  return o;
};
export const clique = () => { const n = Math.round(0.03 * SR); const o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = Math.sin((2 * Math.PI * 2400 * i) / SR) * Math.exp((-i / SR) * 260); return o; };
export const pop = () => { const n = Math.round(0.12 * SR); const o = new Float32Array(n); let fase = 0; for (let i = 0; i < n; i++) { const t = i / SR; fase += (2 * Math.PI * (300 + 900 * Math.exp(-t * 40))) / SR; o[i] = Math.sin(fase) * Math.exp(-t * 30); } return o; };
export const brilho = (r) => { const out = new Float32Array(Math.round(1.2 * SR)); [0, 0.07, 0.14, 0.21].forEach((d, k) => { const s = nota(midi(88 + [0, 4, 7, 12][k]), 0.9, {tipo: 'sine', decai: 5}); for (let i = 0; i < s.length; i++) { const j = i + Math.round(d * SR); if (j < out.length) out[j] += s[i] * 0.4; } }); return out; };

export const SFX = {whoosh, impacto, riser, clique, pop, brilho};

/* ---------- reverb simples (Schroeder) ---------- */
export const reverb = (buf, mix = 0.25, tamanho = 1) => {
  const combs = [1557, 1617, 1491, 1422].map((d) => Math.round(d * tamanho));
  const aps = [225, 556];
  for (const canal of ['L', 'R']) {
    const x = buf[canal]; const y = new Float32Array(x.length);
    for (const [k, d] of combs.entries()) {
      const dd = d + (canal === 'R' ? 23 * (k + 1) : 0); const linha = new Float32Array(dd); let p = 0;
      for (let i = 0; i < x.length; i++) { const out = linha[p]; linha[p] = x[i] + out * 0.82; p = (p + 1) % dd; y[i] += out * 0.25; }
    }
    for (const d of aps) {
      const linha = new Float32Array(d); let p = 0;
      for (let i = 0; i < y.length; i++) { const b = linha[p]; const v = y[i] + b * -0.5; linha[p] = v; y[i] = b + v * 0.5; p = (p + 1) % d; }
    }
    for (let i = 0; i < x.length; i++) x[i] = x[i] * (1 - mix) + y[i] * mix;
  }
};

/* ---------- trilhas por estilo ---------- */
const PROG = {menor: [57, 53, 48, 55], maior: [48, 55, 57, 53], melancolico: [57, 52, 53, 48]}; // Lá menor / Dó maior

export const trilha = ({estilo = 'pulso', bpm = 120, seg = 16, semente = 1}) => {
  const r = prng(semente);
  const buf = criarBuffer(seg + 2);
  const batida = 60 / bpm;
  const compassos = Math.ceil(seg / (batida * 4));
  const prog = estilo === 'rascunho' ? PROG.melancolico : estilo === 'cinematico' ? PROG.menor : PROG.maior;
  const k = kick(); const cl = clap(r);
  for (let c = 0; c < compassos; c++) {
    const raiz = prog[c % prog.length];
    const t0 = c * 4 * batida;
    const acorde = [raiz, raiz + (estilo === 'pulso' && c % 4 !== 0 ? 4 : 3), raiz + 7, raiz + 12];
    if (estilo === 'pulso') {
      for (let b = 0; b < 4; b++) {
        somar(buf, t0 + b * batida, k, 0.9);
        somar(buf, t0 + (b + 0.5) * batida, hat(r), 0.1, 0.3);
        if (b % 2 === 1) somar(buf, t0 + b * batida, cl, 0.35, -0.1);
        somar(buf, t0 + (b + 0.5) * batida, nota(midi(raiz - 12), batida * 0.45, {decai: 6, brilho: 0.8}), 0.32);
      }
      for (let s = 0; s < 8; s++) somar(buf, t0 + s * batida * 0.5, nota(midi(acorde[s % 4] + 12), batida * 0.4, {tipo: 'piano', decai: 9}), 0.11, s % 2 ? 0.4 : -0.4);
      acorde.forEach((n, i) => somar(buf, t0, nota(midi(n), 4 * batida, {tipo: 'pad', ataque: 0.4, decai: 0.3}), 0.05, (i - 1.5) * 0.3));
    } else if (estilo === 'cinematico') {
      somar(buf, t0, nota(midi(raiz - 24), 4 * batida, {tipo: 'sine', ataque: 0.8, decai: 0.15}), 0.5);
      acorde.forEach((n, i) => somar(buf, t0, nota(midi(n), 4 * batida + 0.5, {tipo: 'pad', ataque: 1.2, decai: 0.2}), 0.07, (i - 1.5) * 0.4));
      if (c % 2 === 1) somar(buf, t0 + 2 * batida, nota(midi(acorde[2] + 24), 2 * batida, {tipo: 'piano', decai: 1.2}), 0.08, 0.3);
      for (let b = 0; b < 8; b++) somar(buf, t0 + b * batida * 0.5, hat(r, 0.03), 0.04, 0.5);
    } else if (estilo === 'rascunho') {
      [0, 1, 2, 3].forEach((b) => somar(buf, t0 + b * batida, nota(midi(acorde[[0, 2, 1, 3][b]] + 12), batida * 2, {tipo: 'piano', decai: 1.6}), 0.16, (b - 1.5) * 0.2));
      somar(buf, t0, nota(midi(raiz - 12), 4 * batida, {tipo: 'piano', decai: 0.7}), 0.18);
    } else {
      acorde.forEach((n, i) => somar(buf, t0, nota(midi(n), 4 * batida + 0.3, {tipo: 'pad', ataque: 0.6, decai: 0.4}), 0.08, (i - 1.5) * 0.3));
      for (let b = 0; b < 4; b++) somar(buf, t0 + b * batida, nota(midi(acorde[b] + 12), batida, {tipo: 'piano', decai: 3}), 0.08);
    }
  }
  reverb(buf, estilo === 'pulso' ? 0.12 : 0.32, estilo === 'cinematico' ? 1.4 : 1);
  return buf;
};

export const adicionarSfx = (buf, lista, semente = 9) => {
  const r = prng(semente);
  for (const {tipo, t, ganho = 0.6} of lista) {
    const gerar = SFX[tipo];
    if (!gerar) throw new Error(`Efeito desconhecido: ${tipo}. Use ${Object.keys(SFX).join(', ')}`);
    somar(buf, t, gerar(r), ganho);
  }
};

export const paraWav = (buf, seg) => {
  const n = Math.min(buf.L.length, Math.round(seg * SR));
  let pico = 1e-9;
  for (let i = 0; i < n; i++) pico = Math.max(pico, Math.abs(buf.L[i]), Math.abs(buf.R[i]));
  const g = 0.89 / pico; // ~ -1 dBFS
  const dados = Buffer.alloc(44 + n * 4);
  dados.write('RIFF', 0); dados.writeUInt32LE(36 + n * 4, 4); dados.write('WAVE', 8); dados.write('fmt ', 12);
  dados.writeUInt32LE(16, 16); dados.writeUInt16LE(1, 20); dados.writeUInt16LE(2, 22); dados.writeUInt32LE(SR, 24);
  dados.writeUInt32LE(SR * 4, 28); dados.writeUInt16LE(4, 32); dados.writeUInt16LE(16, 34); dados.write('data', 36); dados.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    const fade = Math.min(1, (n - i) / (0.05 * SR));
    dados.writeInt16LE(Math.round(Math.tanh(buf.L[i] * g) * 32000 * fade), 44 + i * 4);
    dados.writeInt16LE(Math.round(Math.tanh(buf.R[i] * g) * 32000 * fade), 46 + i * 4);
  }
  return dados;
};
