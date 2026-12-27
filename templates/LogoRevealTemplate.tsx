import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {z} from 'zod';
import {Acabamento} from '../components/Acabamento';
import {getBrand} from '../brands';
import {useBrandFonts, familia} from '../components/BrandFonts';
import {LogoReveal} from '../components/LogoReveal';
import {Particulas} from '../components/Particulas';
import {LightSweep} from '../animations/transitions';
import {SplitChars} from '../animations/text';
import {Trilha} from '../components/audio/Trilha';
import {useLayout} from './layout';

/** Vinheta de logo (abertura ou fecho, ~3 s): traço que se desenha ou logo em imagem que abre. */
export const logoRevealSchema = z.object({
  marca: z.string(),
  texto: z.string().optional(),
  imagem: z.string().optional(),
  assinatura: z.string().optional(),
  escuro: z.boolean().default(true),
  trilha: z.string().optional(),
});
export type LogoRevealProps = z.infer<typeof logoRevealSchema>;
export const LOGO_REVEAL_FRAMES = 96;

export const LogoRevealTemplate: React.FC<LogoRevealProps> = (p) => {
  const brand = getBrand(p.marca);
  useBrandFonts(brand);
  const {u} = useLayout();
  const fundo = p.escuro ? brand.cores.escuro : brand.cores.fundo;
  const cor = p.escuro ? brand.cores.noEscuro : brand.cores.texto;
  return (
    <Acabamento brand={brand}>
      <AbsoluteFill style={{background: fundo, justifyContent: 'center', alignItems: 'center', gap: 30 * u, flexDirection: 'column'}}>
        {p.trilha && <Trilha src={p.trilha} fadeIn={1} fadeOut={14} />}
        <Particulas tipo="poeira" quantidade={40} cor={brand.cores.destaque} semente={2} opacidade={0.6} />
        <div style={{filter: p.escuro && p.imagem ? 'brightness(0) invert(1)' : undefined}}>
          <LogoReveal brand={brand} texto={p.texto} imagem={p.imagem} tamanho={180 * u} cor={cor} start={6} />
        </div>
        {p.assinatura && (
          <Sequence from={34} layout="none">
            <div style={{fontFamily: familia(brand, 'mono'), fontSize: 28 * u, letterSpacing: '0.2em', textTransform: 'uppercase', color: brand.cores.destaque}}>
              <SplitChars texto={p.assinatura} porLetra={0.8} />
            </div>
          </Sequence>
        )}
        <LightSweep start={40} dur={26} cor="rgba(255,255,255,0.25)" />
      </AbsoluteFill>
    </Acabamento>
  );
};
