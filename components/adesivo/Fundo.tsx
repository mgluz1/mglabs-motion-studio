import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

/** Raios girando devagar a partir de um ponto (fração 0..1 da tela). */
export const Raios: React.FC<{cor: string; n?: number; cx?: number; cy?: number; giro?: number}> = ({cor, n = 26, cx = 0.5, cy = 0.5, giro = 2.4}) => {
  const f = useCurrentFrame();
  const {fps, width: w, height: h} = useVideoConfig();
  const r = Math.hypot(w, h);
  const passo = (Math.PI * 2) / n;
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(${w * cx} ${h * cy}) rotate(${(f / fps) * giro})`}>
        {Array.from({length: n}, (_, i) => {
          const a = i * passo;
          const p = (g: number) => `${(Math.cos(g) * r).toFixed(1)},${(Math.sin(g) * r).toFixed(1)}`;
          return <polygon key={i} points={`0,0 ${p(a)} ${p(a + passo * 0.46)}`} fill={cor} />;
        })}
      </g>
    </svg>
  );
};

/** Retícula de impressão nos cantos: os pontos encolhem conforme se afastam do canto. */
export const Reticula: React.FC<{cor: string; cantos?: ('se' | 'sd' | 'ie' | 'id')[]; passo?: number; alcance?: number}> = ({cor, cantos = ['sd', 'ie'], passo = 26, alcance = 0.46}) => {
  const f = useCurrentFrame();
  const {fps, width: w, height: h} = useVideoConfig();
  const pontos = useMemo(() => {
    const lista: {x: number; y: number; q: number}[] = [];
    const raio = w * alcance;
    for (const c of cantos) {
      // O fundo é ampliado pela câmera, então a retícula nasce um pouco para dentro da borda.
      const ox = c[1] === 'e' ? w * 0.1 : w * 0.9;
      const oy = c[0] === 's' ? h * 0.1 : h * 0.9;
      for (let j = 0; j * passo * 0.87 < h; j++) for (let i = 0; i * passo < w; i++) {
        const x = i * passo + (j % 2 ? passo / 2 : 0);
        const y = j * passo * 0.87;
        const q = 1 - Math.hypot(x - ox, (y - oy) * 1.25) / raio;
        if (q > 0.04) lista.push({x, y, q});
      }
    }
    return lista;
  }, [cantos.join(), passo, alcance, w, h]);
  const t = f / fps;
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
      {pontos.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={Math.max(0, passo * 0.46 * Math.min(1, p.q * 1.25) * (0.93 + 0.09 * Math.sin(t * 2.2 + p.x * 0.006 + p.y * 0.004)))} fill={cor} />)}
    </svg>
  );
};

/** Órbitas finas para cenas escuras. */
export const Orbitas: React.FC<{cor: string; cx?: number; cy?: number}> = ({cor, cx = 0.5, cy = 0.5}) => {
  const f = useCurrentFrame();
  const {fps, width: w, height: h} = useVideoConfig();
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(${w * cx} ${h * cy}) rotate(${-16 + (f / fps) * 1.6})`} fill="none" stroke={cor} strokeWidth={2}>
        {Array.from({length: 9}, (_, i) => <ellipse key={i} rx={170 + i * 135} ry={(170 + i * 135) * 0.56} opacity={0.9 - i * 0.07} strokeDasharray={i % 3 === 1 ? '2 16' : undefined} strokeLinecap="round" />)}
      </g>
    </svg>
  );
};

export const Fundo: React.FC<{cor: string; luz?: string; lx?: number; ly?: number; children?: React.ReactNode}> = ({cor, luz, lx = 50, ly = 50, children}) => (
  <AbsoluteFill style={{background: cor}}>
    {children}
    {luz && <AbsoluteFill style={{background: `radial-gradient(ellipse 52% 60% at ${lx}% ${ly}%, ${luz}, transparent)`}} />}
  </AbsoluteFill>
);
