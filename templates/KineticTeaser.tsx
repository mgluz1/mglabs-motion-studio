import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig, useCurrentFrame, interpolate} from 'remotion';
import {z} from 'zod';
import {Acabamento} from '../components/Acabamento';
import {getBrand} from '../brands';
import {useBrandFonts} from '../components/BrandFonts';
import {BrandBackground} from '../components/BrandBackground';
import {KineticTitle} from '../components/KineticTitle';
import {Label} from '../components/Label';
import {Surge} from '../animations/reveal';
import {curva} from '../animations/easing';

export const kineticTeaserSchema = z.object({
  marca: z.string(),
  frases: z.array(z.string()).min(1).max(5).describe('uma frase por tela; *asteriscos* marcam o destaque'),
  rotulo: z.string(),
  fecho: z.string().describe('frase final em fundo escuro'),
});
export type KineticTeaserProps = z.infer<typeof kineticTeaserSchema>;

export const POR_FRASE = 54; // 1,8 s
export const FECHO = 75;
export const teaserFrames = (p: KineticTeaserProps) => p.frases.length * POR_FRASE + FECHO;

export const KineticTeaser: React.FC<KineticTeaserProps> = (p) => {
  const brand = getBrand(p.marca);
  useBrandFonts(brand);
  const {width, height} = useVideoConfig();
  const base = Math.min(width, height);
  const vertical = height > width * 1.2;
  return (
    <Acabamento brand={brand}>
      <AbsoluteFill>
        {p.frases.map((f, i) => (
          <Sequence key={i} from={i * POR_FRASE} durationInFrames={POR_FRASE}>
            <Tela brand={brand} base={base} vertical={vertical} rotulo={`${p.rotulo} · ${String(i + 1).padStart(2, '0')}`} frase={f} />
          </Sequence>
        ))}
        <Sequence from={p.frases.length * POR_FRASE} durationInFrames={FECHO}>
          <BrandBackground brand={brand} escuro />
          <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: base * 0.1}}>
            <KineticTitle brand={brand} texto={p.fecho} tamanho={base * 0.085} cor={brand.cores.noEscuro} escuro alinhamento="center" />
            <div style={{height: base * 0.04}} />
            <Surge brand={brand} start={24}><Label brand={brand} cor={brand.cores.destaque} tamanho={base * 0.026}>{brand.assinatura}</Label></Surge>
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </Acabamento>
  );
};

const Tela: React.FC<{brand: ReturnType<typeof getBrand>; base: number; vertical: boolean; rotulo: string; frase: string}> = ({brand, base, vertical, rotulo, frase}) => {
  const frame = useCurrentFrame();
  const linha = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: 'clamp', easing: curva(brand.movimento.entrada)});
  return (
    <AbsoluteFill>
      <BrandBackground brand={brand} />
      <AbsoluteFill style={{justifyContent: 'center', padding: base * 0.09}}>
        <Label brand={brand} tamanho={base * 0.024}>{rotulo}</Label>
        <div style={{height: 2, width: `${linha * 100}%`, background: brand.cores.primaria, margin: `${base * 0.025}px 0`}} />
        <KineticTitle brand={brand} texto={frase} start={4} tamanho={base * (vertical ? 0.11 : 0.09)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
