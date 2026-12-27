import React from 'react';
import {useCurrentFrame, interpolate, AbsoluteFill} from 'remotion';
import {Borrado} from './borrao';

type Tipo = 'cortina' | 'empurrar' | 'fade' | 'corte';

/**
 * Transição de saída aplicada no fim de uma cena (dentro de uma <Sequence>).
 * `fim` é o último quadro da cena; `dur` a duração da transição em quadros.
 */
export const Saida: React.FC<{tipo?: Tipo; fim: number; dur?: number; cor?: string; children: React.ReactNode}> = ({
  tipo = 'cortina', fim, dur = 12, cor = '#10372f', children,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [fim - dur, fim], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (tipo === 'corte') return <AbsoluteFill>{children}</AbsoluteFill>;
  if (tipo === 'fade') return <AbsoluteFill style={{opacity: 1 - p}}>{children}</AbsoluteFill>;
  if (tipo === 'empurrar') return <AbsoluteFill style={{transform: `translateX(${-p * 100}%)`}}>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill>
      {children}
      <AbsoluteFill style={{background: cor, clipPath: `inset(0 ${100 - p * 100}% 0 0)`}} />
    </AbsoluteFill>
  );
};

/* ---------- v0.2: transições cinematográficas (entrada + saída numa só peça) ---------- */

export type TipoTransicao = 'iris' | 'zoom' | 'chicote' | 'diagonal' | 'luz' | 'desfoque' | 'corte';

const janela = (frame: number, a: number, b: number) =>
  interpolate(frame, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const suave = (t: number) => t * t * (3 - 2 * t);

/**
 * Envolve uma cena com transição de entrada (quadros 0→dur) e de saída (fim-dur→fim).
 * Use dentro de uma <Sequence>: o frame é local. `fim` = duração da cena.
 */
export const Transicao: React.FC<{
  entrada?: TipoTransicao; saida?: TipoTransicao; fim: number; dur?: number; cor?: string; borrao?: number; children: React.ReactNode;
}> = ({entrada = 'corte', saida = 'corte', fim, dur = 14, cor = '#000', borrao = 10, children}) => {
  const frame = useCurrentFrame();
  const pe = suave(janela(frame, 0, dur)); // 0→1 entrando
  const ps = suave(janela(frame, fim - dur, fim)); // 0→1 saindo
  const estilo: React.CSSProperties = {};
  const transforms: string[] = [];
  const filtros: string[] = [];
  let clip: string | undefined;
  let cortina: React.ReactNode = null;

  const aplicar = (tipo: TipoTransicao, p: number, sentido: 1 | -1) => {
    // p = quanto da transição falta (1 = invisível, 0 = cena inteira)
    if (p <= 0 || tipo === 'corte') return;
    if (tipo === 'iris') clip = `circle(${(1 - p) * 75}% at 50% 50%)`;
    if (tipo === 'zoom') { transforms.push(`scale(${1 + p * (sentido > 0 ? -0.35 : 1.6)})`); estilo.opacity = 1 - p; filtros.push(`blur(${p * 18}px)`); }
    if (tipo === 'chicote') { transforms.push(`translateX(${p * 110 * sentido}%)`); filtros.push(`blur(${p * (borrao > 1 ? 10 : 28)}px)`); }
    if (tipo === 'diagonal') clip = sentido > 0 ? `polygon(${p * 140 - 40}% 0, 100% 0, 100% 100%, ${p * 140 - 80}% 100%)` : `polygon(0 0, ${(1 - p) * 140}% 0, ${(1 - p) * 140 - 40}% 100%, 0 100%)`;
    if (tipo === 'desfoque') { filtros.push(`blur(${p * 30}px)`); estilo.opacity = 1 - p; }
    if (tipo === 'luz') {
      estilo.opacity = 1 - Math.max(0, p - 0.5) * 2;
      cortina = (
        <AbsoluteFill style={{background: `linear-gradient(100deg, transparent ${p * 120 - 60}%, ${cor} ${p * 120 - 30}%, transparent ${p * 120}%)`, mixBlendMode: 'screen', opacity: Math.sin(p * Math.PI)}} />
      );
    }
  };
  aplicar(entrada, 1 - pe, 1);
  aplicar(saida, ps, -1);
  if (transforms.length) estilo.transform = transforms.join(' ');
  if (filtros.length) estilo.filter = filtros.join(' ');
  if (clip) estilo.clipPath = clip;
  // Motion blur real nas transições que movem a imagem (chicote, zoom, diagonal); íris, luz e desfoque não precisam.
  const moveis = ['chicote', 'zoom', 'diagonal'];
  const janelas: [number, number][] = [];
  if (moveis.includes(entrada)) janelas.push([0, dur]);
  if (moveis.includes(saida)) janelas.push([fim - dur, fim]);
  const conteudo = <AbsoluteFill style={estilo}>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill>
      {borrao > 1 && janelas.length ? <Borrado janelas={janelas} amostras={borrao} obturador={180}>{conteudo}</Borrado> : conteudo}
      {cortina}
    </AbsoluteFill>
  );
};

/** Faixa de luz que atravessa a tela (reflexo em vidro, troca de cena elegante). */
export const LightSweep: React.FC<{start: number; dur?: number; cor?: string; angulo?: number; largura?: number; opacidade?: number}> = ({
  start, dur = 30, cor = 'rgba(255,255,255,0.55)', angulo = 105, largura = 18, opacidade = 1,
}) => {
  const frame = useCurrentFrame();
  const p = janela(frame, start, start + dur);
  if (p <= 0 || p >= 1) return null;
  const x = -30 + p * 160;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: opacidade,
      background: `linear-gradient(${angulo}deg, transparent ${x - largura}%, ${cor} ${x}%, transparent ${x + largura}%)`}} />
  );
};
