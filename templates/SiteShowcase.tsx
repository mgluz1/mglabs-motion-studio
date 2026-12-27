import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig, useCurrentFrame, interpolate, Img, staticFile} from 'remotion';
import {z} from 'zod';
import {Acabamento} from '../components/Acabamento';
import {getBrand} from '../brands';
import {useBrandFonts, familia} from '../components/BrandFonts';
import {BrandBackground} from '../components/BrandBackground';
import {KineticTitle} from '../components/KineticTitle';
import {Label} from '../components/Label';
import {Laptop, Phone} from '../components/DeviceFrame';
import {ScrollShot} from '../components/ScrollShot';
import {FeatureCard} from '../components/FeatureCard';
import {Camera, Parallax} from '../animations/camera';
import {Saida} from '../animations/transitions';
import {Surge} from '../animations/reveal';
import {curva, atrasoItem} from '../animations/easing';

export const siteShowcaseSchema = z.object({
  marca: z.string().describe('id em brands/ (estúdio que assina o vídeo)'),
  rotulo: z.string().describe('linha curta em mono acima do título'),
  titulo: z.string().describe('use *asteriscos* para a palavra em destaque'),
  url: z.string(),
  capturaDesktop: z.string().describe('caminho em assets/, ex.: captures/<slug>/desktop-full.png'),
  capturaMobile: z.string(),
  alturaDesktop: z.number().describe('altura/largura da captura desktop (ex.: 4.2)'),
  alturaMobile: z.number(),
  destaques: z.array(z.object({titulo: z.string(), texto: z.string().optional()})).max(3),
  chamada: z.string(),
  assinatura: z.string().optional(),
});

export type SiteShowcaseProps = z.infer<typeof siteShowcaseSchema>;

export const SITE_SHOWCASE_FRAMES = 480; // 16 s a 30 fps

export const SiteShowcase: React.FC<SiteShowcaseProps> = (props) => {
  const brand = getBrand(props.marca);
  useBrandFonts(brand);
  const {width, height} = useVideoConfig();
  const vertical = height > width * 1.2;
  const quadrado = !vertical && Math.abs(width - height) < 10;
  const base = Math.min(width, height);

  return (
    <Acabamento brand={brand}>
      <AbsoluteFill style={{background: brand.cores.fundo}}>
        {/* 1. Gancho */}
        <Sequence durationInFrames={96}>
          <Saida tipo="cortina" fim={96} dur={14} cor={brand.cores.primaria}>
            <BrandBackground brand={brand} />
            <AbsoluteFill style={{justifyContent: 'center', padding: base * 0.09}}>
              <Label brand={brand} tamanho={base * 0.026}>{props.rotulo}</Label>
              <div style={{height: base * 0.03}} />
              <KineticTitle brand={brand} texto={props.titulo} start={8} tamanho={base * (vertical ? 0.105 : quadrado ? 0.09 : 0.11)} />
            </AbsoluteFill>
          </Saida>
        </Sequence>

        {/* 2. Site no notebook, rolando */}
        <Sequence from={96} durationInFrames={150}>
          <CenaDesktop {...props} vertical={vertical} quadrado={quadrado} base={base} />
        </Sequence>

        {/* 3. Versão mobile com parallax */}
        <Sequence from={246} durationInFrames={110}>
          <CenaMobile {...props} vertical={vertical} base={base} />
        </Sequence>

        {/* 4. Destaques */}
        <Sequence from={356} durationInFrames={58}>
          <Saida tipo="cortina" fim={58} dur={12} cor={brand.cores.escuro}>
            <BrandBackground brand={brand} />
            <CenaDestaques {...props} vertical={vertical} quadrado={quadrado} base={base} />
          </Saida>
        </Sequence>

        {/* 5. Chamada */}
        <Sequence from={414} durationInFrames={66}>
          <CenaChamada {...props} vertical={vertical} base={base} />
        </Sequence>
      </AbsoluteFill>
    </Acabamento>
  );
};

type Extra = {vertical: boolean; quadrado?: boolean; base: number};

const CenaDesktop: React.FC<SiteShowcaseProps & Extra> = (p) => {
  const brand = getBrand(p.marca);
  const {width} = useVideoConfig();
  const larguraLaptop = p.vertical ? width * 0.98 : p.quadrado ? width * 0.92 : width * 0.72;
  const tela = larguraLaptop * 0.86;
  return (
    <Saida tipo="cortina" fim={150} dur={14} cor={brand.cores.primaria}>
      <BrandBackground brand={brand} />
      <Camera keys={p.vertical ? [{f: 0, zoom: 1.0}, {f: 60, zoom: 1.18}, {f: 150, zoom: 1.32, y: -2}] : [{f: 0, zoom: 0.92}, {f: 70, zoom: 1.0}, {f: 150, zoom: 1.12, y: 4}]} ease={curva(brand.movimento.ritmo)}>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <Laptop largura={larguraLaptop} brand={brand}>
            <ScrollShot src={p.capturaDesktop} inicio={18} fim={140} ate={0.6} larguraPx={tela} alturaJanelaPx={tela * 0.625} alturaImagemRelativa={p.alturaDesktop} />
          </Laptop>
        </AbsoluteFill>
      </Camera>
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: p.base * 0.06}}>
        <Surge brand={brand} start={10}>
          <div style={{fontFamily: familia(brand, 'mono'), fontSize: p.base * 0.026, padding: '0.5em 1em', borderRadius: 99, background: brand.cores.superficie, border: `1px solid ${brand.cores.fio}`, color: brand.cores.texto}}>{p.url}</div>
        </Surge>
      </AbsoluteFill>
    </Saida>
  );
};

const CenaMobile: React.FC<SiteShowcaseProps & Extra> = (p) => {
  const brand = getBrand(p.marca);
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const larguraPhone = p.vertical ? width * 0.62 : height * 0.36;
  const telaW = larguraPhone * 0.91;
  const entrada = interpolate(frame, [0, 22], [80, 0], {extrapolateRight: 'clamp', easing: curva(brand.movimento.entrada)});
  return (
    <Saida tipo="cortina" fim={110} dur={12} cor={brand.cores.fundo}>
      <BrandBackground brand={brand} escuro />
      <Parallax profundidade={0.6}>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 0.18, transform: 'scale(1.4)'}}>
          <Img src={staticFile(p.capturaDesktop)} style={{width: '80%', filter: 'grayscale(1)'}} />
        </AbsoluteFill>
      </Parallax>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `translateY(${entrada}%)`}}>
        <Phone largura={larguraPhone} brand={brand}>
          <ScrollShot src={p.capturaMobile} inicio={20} fim={104} ate={0.5} larguraPx={telaW} alturaJanelaPx={telaW * (19.5 / 9)} alturaImagemRelativa={p.alturaMobile} />
        </Phone>
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: p.base * 0.06}}>
        <Surge brand={brand} start={8}><Label brand={brand} cor={brand.cores.noEscuro} tamanho={p.base * 0.026}>Também no celular</Label></Surge>
      </AbsoluteFill>
    </Saida>
  );
};

const CenaDestaques: React.FC<SiteShowcaseProps & Extra> = (p) => {
  const brand = getBrand(p.marca);
  const {fps, width} = useVideoConfig();
  const coluna = p.vertical || p.quadrado;
  const larguraCard = p.vertical ? width * 0.78 : p.quadrado ? width * 0.54 : Math.min(width * 0.27, p.base * 0.5);
  return (
    <AbsoluteFill style={{flexDirection: coluna ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: p.base * (p.quadrado ? 0.02 : 0.035)}}>
      {p.destaques.map((d, i) => (
        <Surge key={i} brand={brand} start={atrasoItem(brand, i, fps) * 2} distancia={40}>
          <FeatureCard brand={brand} numero={String(i + 1).padStart(2, '0')} titulo={d.titulo} texto={d.texto} largura={larguraCard} />
        </Surge>
      ))}
    </AbsoluteFill>
  );
};

const CenaChamada: React.FC<SiteShowcaseProps & Extra> = (p) => {
  const brand = getBrand(p.marca);
  return (
    <AbsoluteFill>
      <BrandBackground brand={brand} escuro halo />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: p.base * 0.035, padding: p.base * 0.08, textAlign: 'center'}}>
        <KineticTitle brand={brand} texto={p.chamada} tamanho={p.base * 0.085} cor={brand.cores.noEscuro} escuro alinhamento="center" />
        <Surge brand={brand} start={18}>
          {brand.logo ? (
            <Img src={staticFile(brand.logo)} style={{height: p.base * 0.06, filter: 'brightness(0) invert(1)'}} />
          ) : null}
          <div style={{marginTop: p.base * 0.015}}><Label brand={brand} cor={brand.cores.destaque} tamanho={p.base * 0.026}>{p.assinatura ?? brand.assinatura}</Label></div>
        </Surge>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
