import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type Vetor = {largura: number; altura: number; camadas: {d: string; caixa: number[]}[]};

/**
 * Carrega o símbolo da marca em camadas (gerado por scripts/vetorizar.py).
 * O arquivo é material privado: fica em assets/private/<marca>/mascote.json, fora do git.
 */
export const useMascote = (marca: string) => {
  const [v, setV] = useState<Vetor | null>(null);
  const [h] = useState(() => delayRender(`mascote ${marca}`));
  useEffect(() => {
    fetch(staticFile(`private/${marca}/mascote.json`))
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(setV)
      .catch((e) => console.error(`Sem mascote em assets/private/${marca}: rode scripts/privados.mjs e scripts/vetorizar.py.`, e))
      .finally(() => continueRender(h));
  }, [marca, h]);
  return v;
};

/** Mascote vivo: respira, amassa em `aperto` (−1..1) e olha para `olhar`. O traço é o oficial. */
export const Mascote: React.FC<{vetor: Vetor | null; tam: number; cor: string; rosto?: string; aperto?: number; olhar?: [number, number]; giro?: number; fase?: number}> = ({
  vetor, tam, cor, rosto = '#fff', aperto = 0, olhar = [0, 0], giro = 0, fase = 0,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (!vetor) return null;
  const [corpo, dobra, ...feicoes] = vetor.camadas;
  const [x0, y0, x1, y1] = corpo.caixa;
  const t = f / fps + fase;
  const a = aperto + Math.sin(t * 3.1) * 0.012;
  const cx = (x0 + x1) / 2;
  const rot = giro + Math.sin(t * 1.7) * 1.4;
  return (
    <svg width={tam} height={(tam * (y1 - y0)) / (x1 - x0)} viewBox={`${x0} ${y0} ${x1 - x0} ${y1 - y0}`} style={{display: 'block', overflow: 'visible'}}>
      <g transform={`translate(${cx} ${y1}) rotate(${rot}) scale(${1 + a} ${1 - a}) translate(${-cx} ${-y1})`}>
        <path d={corpo.d} fill={cor} />
        <path d={dobra.d} fill={cor} transform={`rotate(${Math.sin(t * 2.3) * 1.2} ${dobra.caixa[0]} ${dobra.caixa[3]})`} />
        <g transform={`translate(${olhar[0]} ${olhar[1]})`}>{feicoes.map((c, i) => <path key={i} d={c.d} fill={rosto} />)}</g>
      </g>
    </svg>
  );
};
