import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {z} from 'zod';
import {Acabamento} from '../components/Acabamento';
import {getBrand} from '../brands';
import {useBrandFonts, familia} from '../components/BrandFonts';
import {BrandBackground} from '../components/BrandBackground';
import {Laptop, Phone} from '../components/DeviceFrame';
import {ScrollShot} from '../components/ScrollShot';
import {KineticTitle} from '../components/KineticTitle';
import {Label} from '../components/Label';
import {Camera3D, Tilt3D} from '../animations/camera3d';
import {Parallax} from '../animations/camera';
import {Transicao, LightSweep} from '../animations/transitions';
import {Marker, SplitChars} from '../animations/text';
import {Surge} from '../animations/reveal';
import {atrasoItem} from '../animations/easing';
import {Trilha} from '../components/audio/Trilha';
import {useLayout} from './layout';

/** Apresentação premium de site (case): desafio, rolagem em 3D, celular, destaques e assinatura do estúdio. */
export const sitePremiumSchema = z.object({
  marca: z.string(),
  cliente: z.string(),
  categoria: z.string(),
  desafio: z.string(),
  solucao: z.string(),
  capturaPagina: z.string(),
  alturaPagina: z.number(),
  capturaCelular: z.string(),
  destaques: z.array(z.string()).min(2).max(4),
  fecho: z.string(),
  assinatura: z.string(),
  trilha: z.string().optional(),
});
export type SitePremiumProps = z.infer<typeof sitePremiumSchema>;
export const SITE_PREMIUM_FRAMES = 480;
const C = {abre: 0, site: 84, celular: 258, fecho: 384};

export const SitePremium: React.FC<SitePremiumProps> = (p) => {
  const brand = getBrand(p.marca);
  useBrandFonts(brand);
  const frame = useCurrentFrame();
  const {w, h, fps, vertical, horizontal, u} = useLayout();
  const corpo = familia(brand, 'corpo');
  const larguraLaptop = vertical ? w * 0.94 : horizontal ? w * 0.62 : w * 0.86;
  const tela = larguraLaptop * 0.86;
  const larguraPhone = vertical ? w * 0.52 : horizontal ? w * 0.2 : w * 0.36;

  return (
    <Acabamento brand={brand}>
      <AbsoluteFill style={{background: brand.cores.fundo}}>
        {p.trilha && <Trilha src={p.trilha} volume={0.75} />}

        {/* 1. Abertura: cliente, categoria e o desafio real */}
        <Sequence from={C.abre} durationInFrames={C.site + 10}>
          <Transicao saida="zoom" fim={C.site + 10} dur={14}>
            <AbsoluteFill style={{background: brand.cores.escuro}} />
            <AbsoluteFill style={{justifyContent: 'center', padding: w * 0.08, gap: 30 * u}}>
              <Label brand={brand} cor={brand.cores.destaque} tamanho={26 * u}>{p.categoria}</Label>
              <div style={{fontFamily: familia(brand, 'titulo'), fontStyle: 'italic', fontSize: (vertical ? 150 : 140) * u, color: brand.cores.noEscuro, lineHeight: 1}}>
                <SplitChars texto={p.cliente} start={6} porLetra={1.2} />
              </div>
              <Surge brand={brand} start={26}>
                <div style={{fontFamily: corpo, fontSize: (vertical ? 44 : 38) * u, lineHeight: 1.3, color: brand.cores.noEscuro, opacity: 0.86, maxWidth: 1300 * u}}>{p.desafio}</div>
              </Surge>
            </AbsoluteFill>
          </Transicao>
        </Sequence>

        {/* 2. O site em 3D: órbita lenta e rolagem da página inteira */}
        <Sequence from={C.site} durationInFrames={C.celular - C.site + 12}>
          <Transicao entrada="zoom" saida="chicote" fim={C.celular - C.site + 12} dur={12}>
            <BrandBackground brand={brand} />
            <Camera3D keys={[{f: 0, orbita: 22, inclina: 14, dolly: -260}, {f: 120, orbita: -4, inclina: 4, dolly: 40}, {f: 180, orbita: -8, inclina: 2, dolly: 80}]}>
              <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
                <Laptop largura={larguraLaptop} brand={brand}>
                  <ScrollShot src={p.capturaPagina} inicio={16} fim={170} ate={0.82} larguraPx={tela} alturaJanelaPx={tela * 0.625} alturaImagemRelativa={p.alturaPagina} />
                  <LightSweep start={4} dur={40} cor="rgba(255,255,255,0.4)" />
                </Laptop>
              </AbsoluteFill>
            </Camera3D>
            <AbsoluteFill style={{justifyContent: vertical ? 'flex-start' : 'flex-end', alignItems: 'center', padding: vertical ? `${h * 0.14}px ${w * 0.08}px 0` : `0 ${w * 0.08}px ${h * 0.07}px`}}>
              <Surge brand={brand} start={30}>
                <div style={{fontFamily: corpo, fontSize: (vertical ? 44 : 36) * u, color: brand.cores.texto, background: brand.cores.superficie, padding: `${18 * u}px ${28 * u}px`, borderRadius: 16 * u, border: `1px solid ${brand.cores.fio}`, maxWidth: 1100 * u, lineHeight: 1.3}}>
                  <Marker cor={`${brand.cores.secundario}55`} start={50}>{p.solucao.split('. ')[0]}.</Marker>
                </div>
              </Surge>
            </AbsoluteFill>
          </Transicao>
        </Sequence>

        {/* 3. Celular com parallax e os destaques do projeto */}
        <Sequence from={C.celular} durationInFrames={C.fecho - C.celular + 12}>
          <Transicao entrada="chicote" saida="iris" fim={C.fecho - C.celular + 12} dur={12}>
            <AbsoluteFill style={{background: brand.cores.superficie}} />
            <Parallax profundidade={0.6}>
              <AbsoluteFill style={{opacity: 0.12, filter: 'blur(8px) grayscale(1)'}}>
                <Img src={staticFile(p.capturaPagina)} style={{width: '100%'}} />
              </AbsoluteFill>
            </Parallax>
            <AbsoluteFill style={{flexDirection: horizontal ? 'row' : 'column', justifyContent: 'center', alignItems: 'center', gap: (horizontal ? 90 : 50) * u}}>
              <Tilt3D rx={4} ry={interpolate(frame - C.celular, [0, 120], [-16, 8])}>
                <Phone largura={larguraPhone} brand={brand}>
                  <ScrollShot src={p.capturaCelular} inicio={10} fim={110} ate={0.0} larguraPx={larguraPhone * 0.91} alturaJanelaPx={larguraPhone * 1.97} alturaImagemRelativa={2.16} />
                </Phone>
              </Tilt3D>
              <div style={{display: 'flex', flexDirection: 'column', gap: 18 * u}}>
                {p.destaques.map((d, i) => (
                  <Surge key={d} brand={brand} start={18 + atrasoItem(brand, i, fps) * 4}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 16 * u, fontFamily: corpo, fontSize: (vertical ? 40 : 34) * u, color: brand.cores.texto}}>
                      <span style={{width: 14 * u, height: 14 * u, borderRadius: 99, background: brand.cores.primaria}} />{d}
                    </div>
                  </Surge>
                ))}
              </div>
            </AbsoluteFill>
          </Transicao>
        </Sequence>

        {/* 4. Assinatura do estúdio */}
        <Sequence from={C.fecho}>
          <AbsoluteFill style={{background: brand.cores.escuro, justifyContent: 'center', alignItems: horizontal ? 'flex-start' : 'center', padding: w * 0.08, gap: 34 * u}}>
            {brand.logo && <Img src={staticFile(brand.logo)} style={{height: 90 * u, filter: 'brightness(0) invert(1)'}} />}
            <KineticTitle brand={brand} texto={p.fecho} start={6} tamanho={(vertical ? 104 : 92) * u} cor={brand.cores.noEscuro} escuro alinhamento={horizontal ? 'left' : 'center'} />
            <div style={{fontFamily: familia(brand, 'mono'), fontSize: 30 * u, color: brand.cores.destaque, opacity: interpolate(frame - C.fecho, [30, 44], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{p.assinatura}</div>
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </Acabamento>
  );
};
