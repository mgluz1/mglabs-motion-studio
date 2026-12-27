import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {z} from 'zod';
import {Acabamento} from '../components/Acabamento';
import {getBrand} from '../brands';
import {useBrandFonts, familia} from '../components/BrandFonts';
import {Tremor} from '../animations/tremor';
import {Personagem, Banco, type Pose} from '../components/Personagem';
import {Trilha} from '../components/audio/Trilha';
import {useLayout} from './layout';

/**
 * Animação narrativa 2D em rabisco: planos parados, corte seco, legenda na tela.
 * Sem voz por padrão (voz sintética é paga e precisa de autorização). O texto vem do roteiro aprovado.
 */
const plano = z.enum(['geral', 'dois', 'close-jovem', 'close-velho', 'maos', 'vazio', 'titulo']);
export const narrativa2DSchema = z.object({
  marca: z.string(),
  titulo: z.string(),
  planos: z.array(z.object({
    plano,
    seg: z.number().min(0.8).max(6),
    texto: z.string().optional(),
    fala: z.boolean().optional(),
    poseJovem: z.enum(['celular', 'olhando', 'surpreso', 'maos', 'cabisbaixo', 'erguido']).optional(),
    poseVelho: z.enum(['celular', 'olhando', 'surpreso', 'maos', 'cabisbaixo', 'erguido']).optional(),
  })).min(1),
  assinatura: z.string(),
  trilha: z.string().optional(),
});
export type Narrativa2DProps = z.infer<typeof narrativa2DSchema>;
export const narrativaFrames = (p: Narrativa2DProps, fps = 30) => p.planos.reduce((s, x) => s + Math.round(x.seg * fps), 0);

const Papel: React.FC<{cor: string}> = ({cor}) => (
  <AbsoluteFill style={{background: cor}}>
    <svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.18, mixBlendMode: 'multiply'}}>
      <filter id="papel"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.25  0 0 0 0.6 0" /></filter>
      <rect width="100%" height="100%" filter="url(#papel)" />
    </svg>
  </AbsoluteFill>
);

export const Narrativa2D: React.FC<Narrativa2DProps> = (props) => {
  const brand = getBrand(props.marca);
  useBrandFonts(brand);
  const {w, h, fps, vertical, u} = useLayout();
  const azul = brand.cores.primaria;
  const tinta = brand.cores.texto;
  const papel = brand.cores.fundo;
  const marcador = familia(brand, 'titulo');
  const base = Math.min(w, h);

  let t = 0;
  const cenas = props.planos.map((p, i) => {
    const dur = Math.round(p.seg * fps);
    const from = t;
    t += dur;
    const pj = (p.poseJovem ?? 'olhando') as Pose;
    const pv = (p.poseVelho ?? 'olhando') as Pose;
    const close = p.plano.startsWith('close') || p.plano === 'maos';
    const tam = close ? base * (vertical ? 2.1 : 1.5) : base * (vertical ? 0.62 : 0.5);
    const yBanco = h * (vertical ? 0.56 : 0.62);
    const assento = yBanco + base * 0.036; // linha do assento do banco
    const fig = (pose: Pose, versao: 'jovem' | 'velho', x: number, espelhar: boolean, olhar = 0) => (
      <div style={{position: 'absolute', width: tam * 0.67, height: tam, left: x - tam * 0.33, top: close ? h * (vertical ? 0.1 : -0.04) : assento - tam * 0.675}}>
        <Personagem pose={pose} versao={versao} azul={azul} tinta={tinta} papel={papel} espelhar={espelhar} olhar={olhar} />
      </div>
    );
    let conteudo: React.ReactNode = null;
    if (p.plano === 'titulo') {
      conteudo = (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: base * 0.1, textAlign: 'center'}}>
          <div style={{fontFamily: marcador, fontSize: 110 * u, color: tinta, lineHeight: 1.05}}>{p.texto}</div>
          <div style={{width: 260 * u, height: 14 * u, background: azul, marginTop: 30 * u, borderRadius: 4}} />
        </AbsoluteFill>
      );
    } else {
      const banco = (
        <div style={{position: 'absolute', left: w / 2 - base * 0.48, top: yBanco - base * 0.02}}>
          <Banco largura={base * 0.96} tinta={tinta} />
        </div>
      );
      if (p.plano === 'geral') conteudo = <>{banco}{fig(pj, 'jovem', w * 0.38, false)}</>;
      if (p.plano === 'vazio') conteudo = <>{banco}{fig(pj, 'jovem', w * 0.38, false, -1)}</>;
      if (p.plano === 'dois') conteudo = <>{banco}{fig(pj, 'jovem', w * 0.34, false, 1)}{fig(pv, 'velho', w * 0.66, true, 1)}</>;
      if (p.plano === 'close-jovem' || p.plano === 'maos') conteudo = fig(p.plano === 'maos' ? 'maos' : pj, 'jovem', w * 0.5, false, p.plano === 'maos' ? 0 : 0.6);
      if (p.plano === 'close-velho') conteudo = fig(pv, 'velho', w * 0.5, true, 0.6);
    }
    return (
      <Sequence key={i} from={from} durationInFrames={dur} name={`${i + 1}-${p.plano}`}>
        <Papel cor={papel} />
        <Tremor forca={4} porSegundo={8}>{conteudo}</Tremor>
        {p.texto && p.plano !== 'titulo' && (
          <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', padding: `0 ${base * 0.07}px ${h * (vertical ? 0.1 : 0.07)}px`}}>
            <Tremor forca={2} porSegundo={8}>
              <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', padding: `0 ${base * 0.07}px ${h * (vertical ? 0.1 : 0.07)}px`, textAlign: 'center'}}>
                <div style={{fontFamily: marcador, fontSize: (p.fala ? 72 : 60) * u, lineHeight: 1.15, color: p.fala ? tinta : '#3a3a3a',
                  background: papel, padding: `${14 * u}px ${26 * u}px`, borderRadius: 10 * u, border: `${4 * u}px solid ${tinta}`, transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)`}}>{p.texto}</div>
              </AbsoluteFill>
            </Tremor>
          </AbsoluteFill>
        )}
      </Sequence>
    );
  });

  return (
    <Acabamento brand={brand}>
      <AbsoluteFill style={{background: papel}}>
        {props.trilha && <Trilha src={props.trilha} volume={0.7} fadeIn={20} fadeOut={45} />}
        {cenas}
        <Sequence from={t - Math.round(1.6 * fps)}>
          <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: h * 0.08}}>
            <div style={{fontFamily: marcador, fontSize: 40 * u, color: azul}}>{props.assinatura}</div>
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </Acabamento>
  );
};
