import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile} from 'remotion';
import {z} from 'zod';
import {Acabamento} from '../components/Acabamento';
import {getBrand} from '../brands';
import {useBrandFonts, familia} from '../components/BrandFonts';
import {BrandBackground} from '../components/BrandBackground';
import {Phone} from '../components/DeviceFrame';
import {KineticTitle} from '../components/KineticTitle';
import {FeedApp} from '../components/ui/FeedApp';
import {Toast} from '../components/ui/Toast';
import {Particulas} from '../components/Particulas';
import {SplitChars} from '../animations/text';
import {Tilt3D} from '../animations/camera3d';
import {Transicao} from '../animations/transitions';
import {b, pulso, type Grade} from '../animations/beat';
import {Trilha} from '../components/audio/Trilha';
import {Borrado} from '../animations/borrao';
import {useLayout} from './layout';

export const appLaunchSchema = z.object({
  marca: z.string(),
  bpm: z.number().default(120),
  gancho: z.array(z.string()).length(3),
  titulo: z.string(),
  subtitulo: z.string(),
  tipos: z.array(z.string()).min(2),
  itens: z.array(z.object({titulo: z.string(), tipo: z.string(), dominio: z.string().optional(), capa: z.string().optional()})).min(4),
  rotuloTipos: z.string(),
  recursos: z.array(z.object({titulo: z.string(), texto: z.string().optional()})).min(1).max(3),
  fecho: z.string(),
  cta: z.string(),
  rodape: z.string(),
  simbolo: z.string().optional(),
  imagemFecho: z.string().optional(),
  trilha: z.string().optional(),
});
export type AppLaunchProps = z.infer<typeof appLaunchSchema>;

/** 36 batidas. A 120 BPM e 30 fps, cada batida tem 15 quadros: tudo corta na música. */
export const appLaunchFrames = (bpm = 120, fps = 30) => Math.round(36 * (60 / bpm) * fps);

export const AppLaunch: React.FC<AppLaunchProps> = (p) => {
  const brand = getBrand(p.marca);
  useBrandFonts(brand);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {w, h, vertical, horizontal, u} = useLayout();
  const g: Grade = {bpm: p.bpm, fps};
  const corpo = familia(brand, 'corpo');
  const larguraPhone = vertical ? w * 0.6 : horizontal ? w * 0.22 : w * 0.4;
  const B = (n: number) => b(g, n);
  const bate = pulso(g, frame, 5);

  const tela = (start: number, tipoAtivo?: string, rolagem = 0) => (
    <Phone largura={larguraPhone} brand={brand}>
      <FeedApp brand={brand} itens={p.itens} tipos={p.tipos} tipoAtivo={tipoAtivo} rolagem={rolagem} largura={larguraPhone * 0.91} simbolo={p.simbolo} start={start} />
    </Phone>
  );

  return (
    <Acabamento brand={brand}>
      <AbsoluteFill style={{background: brand.cores.fundo}}>
        {p.trilha && <Trilha src={p.trilha} volume={0.85} fadeIn={2} fadeOut={30} />}

        {/* A. Gancho: três frases, uma a cada duas batidas, corte seco no tempo */}
        {p.gancho.map((frase, i) => {
          const escuro = i === 1;
          return (
            <Sequence key={i} from={B(i * 2)} durationInFrames={B(2)}>
              <Borrado janelas={[[0, 14]]} amostras={6}>
                <AbsoluteFill style={{background: escuro ? brand.cores.escuro : brand.cores.fundo, justifyContent: 'center', alignItems: 'center', padding: w * 0.08}}>
                  <div style={{fontFamily: corpo, fontWeight: 600, fontSize: (vertical ? 118 : 104) * u, letterSpacing: '-0.04em', lineHeight: 1, textAlign: 'center',
                    color: escuro ? brand.cores.noEscuro : brand.cores.texto, transform: `scale(${1 + bate * 0.03})`}}>
                    <SplitChars texto={frase} porLetra={0.7} start={i === 0 ? -8 : 0} />
                  </div>
                </AbsoluteFill>
              </Borrado>
            </Sequence>
          );
        })}

        {/* B. Herói: o app entra girando, título com ênfase */}
        <Sequence from={B(6)} durationInFrames={B(8) + 8}>
          <Transicao entrada="iris" saida="chicote" fim={B(8) + 8} dur={10}>
            <BrandBackground brand={brand} />
            <Particulas tipo="bokeh" quantidade={10} cor={brand.cores.primaria} semente={3} opacidade={0.6} />
            <Heroi>
              {(local) => {
                const ent = spring({frame: local, fps, config: {damping: 16, stiffness: 110}});
                const ry = interpolate(local, [0, B(8)], [28, -10]);
                return (
                  <AbsoluteFill style={{flexDirection: horizontal ? 'row' : 'column', justifyContent: 'center', alignItems: 'center', gap: horizontal ? w * 0.06 : h * 0.03, padding: w * 0.07}}>
                    <div style={{maxWidth: horizontal ? w * 0.4 : undefined, textAlign: horizontal ? 'left' : 'center'}}>
                      <KineticTitle brand={brand} texto={p.titulo} start={4} tamanho={(vertical ? 112 : 96) * u} alinhamento={horizontal ? 'left' : 'center'} />
                      <div style={{fontFamily: corpo, fontSize: (vertical ? 34 : 30) * u, color: brand.cores.secundario, marginTop: 22 * u, lineHeight: 1.35, maxWidth: 820 * u, opacity: interpolate(local, [18, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
                        {p.subtitulo}
                      </div>
                    </div>
                    <div style={{transform: `translateY(${(1 - ent) * h * 0.5}px)`}}>
                      <Tilt3D rx={6} ry={ry}>{tela(B(1), undefined, interpolate(local, [B(3), B(8)], [0, 260], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))}</Tilt3D>
                    </div>
                  </AbsoluteFill>
                );
              }}
            </Heroi>
          </Transicao>
        </Sequence>

        {/* C. Separado por tipo: o filtro troca a cada duas batidas */}
        <Sequence from={B(14)} durationInFrames={B(8) + 8}>
          <Transicao entrada="chicote" saida="zoom" fim={B(8) + 8} dur={10}>
            <AbsoluteFill style={{background: brand.cores.escuro}} />
            <Particulas tipo="poeira" quantidade={50} cor={brand.cores.primaria} semente={5} />
            <AbsoluteFill style={{flexDirection: horizontal ? 'row' : 'column', justifyContent: 'center', alignItems: 'center', gap: h * 0.035}}>
              <div style={{fontFamily: corpo, fontWeight: 600, fontSize: (vertical ? 76 : 64) * u, color: brand.cores.noEscuro, letterSpacing: '-0.03em', textAlign: 'center', maxWidth: horizontal ? w * 0.36 : w * 0.86}}>
                <SplitChars texto={p.rotuloTipos} start={4} porLetra={0.6} />
              </div>
              <Filtro passos={p.tipos.length} dur={B(2)}>
                {(i, local) => (
                  <div style={{transform: `scale(${1 + pulso(g, local, 4) * 0.015})`}}>{tela(0, p.tipos[i])}</div>
                )}
              </Filtro>
            </AbsoluteFill>
          </Transicao>
        </Sequence>

        {/* D. Recursos: um cartão por batida forte, o app ao fundo */}
        <Sequence from={B(22)} durationInFrames={B(8) + 8}>
          <Transicao entrada="zoom" saida="diagonal" fim={B(8) + 8} dur={10}>
            <BrandBackground brand={brand} />
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', filter: 'blur(6px)', opacity: 0.5, transform: 'scale(1.15)'}}>{tela(0)}</AbsoluteFill>
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 26 * u, flexDirection: 'column'}}>
              {p.recursos.map((r, i) => (
                <Toast key={i} brand={brand} titulo={r.titulo} texto={r.texto} start={B(i * 2)} fim={B(8) + 8} escala={(vertical ? 2.2 : 1.8) * u} />
              ))}
            </AbsoluteFill>
          </Transicao>
        </Sequence>

        {/* E. Fecho: imagem da marca, chamada e botão */}
        <Sequence from={B(30)}>
          <AbsoluteFill style={{background: brand.cores.fundo, justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 34 * u, padding: w * 0.08, textAlign: 'center'}}>
            {p.imagemFecho && (
              <Img src={staticFile(p.imagemFecho)} style={{width: (vertical ? 0.86 : horizontal ? 0.36 : 0.62) * w, borderRadius: 24 * u,
                transform: `scale(${0.9 + 0.1 * spring({frame: frame - B(30), fps, config: {damping: 14}})})`}} />
            )}
            <KineticTitle brand={brand} texto={p.fecho} start={4} tamanho={(vertical ? 86 : 72) * u} alinhamento="center" />
            <div style={{fontFamily: corpo, fontWeight: 600, fontSize: 38 * u, color: '#fff', background: brand.cores.primaria, borderRadius: 99, padding: `${22 * u}px ${48 * u}px`,
              transform: `scale(${spring({frame: frame - B(32), fps, config: {damping: 11}}) * (1 + bate * 0.04)})`}}>{p.cta}</div>
            <div style={{fontFamily: familia(brand, 'mono'), fontSize: 24 * u, color: brand.cores.secundario, opacity: interpolate(frame, [B(33), B(34)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{p.rodape}</div>
          </AbsoluteFill>
          <Particulas tipo="confete" quantidade={36} cores={[brand.cores.primaria, brand.cores.primaria2, '#ffd76a']} semente={8} start={B(32)} opacidade={0.9} />
        </Sequence>
      </AbsoluteFill>
    </Acabamento>
  );
};

/** Expõe o quadro local da Sequence para a cena. */
const Heroi: React.FC<{children: (local: number) => React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  return <>{children(frame)}</>;
};

/** Troca o passo a cada `dur` quadros. */
const Filtro: React.FC<{passos: number; dur: number; children: (i: number, local: number) => React.ReactNode}> = ({passos, dur, children}) => {
  const frame = useCurrentFrame();
  const i = Math.min(passos - 1, Math.floor(frame / dur));
  return <Sequence from={i * dur} layout="none" key={i}>{children(i, frame - i * dur)}</Sequence>;
};
