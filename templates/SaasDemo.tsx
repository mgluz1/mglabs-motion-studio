import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {z} from 'zod';
import {Acabamento} from '../components/Acabamento';
import {getBrand} from '../brands';
import {useBrandFonts, familia} from '../components/BrandFonts';
import {BrandBackground} from '../components/BrandBackground';
import {BrowserWindow} from '../components/DeviceFrame';
import {Cursor} from '../components/Cursor';
import {Toast} from '../components/ui/Toast';
import {Spotlight} from '../components/ui/Spotlight';
import {Label} from '../components/Label';
import {KineticTitle} from '../components/KineticTitle';
import {Transicao} from '../animations/transitions';
import {SplitChars} from '../animations/text';
import {Surge} from '../animations/reveal';
import {Trilha} from '../components/audio/Trilha';
import {useLayout} from './layout';

/**
 * Demo de SaaS: janela com a tela real, cursor que clica, foco na área, zoom e notificação por passo.
 * Coordenadas de cursor e foco em fração da captura (0..1), então servem para qualquer formato.
 */
const ponto = z.object({x: z.number(), y: z.number()});
export const saasDemoSchema = z.object({
  marca: z.string(),
  produto: z.string(),
  categoria: z.string(),
  contexto: z.string(),
  desafio: z.string(),
  url: z.string().optional(),
  passos: z.array(z.object({
    captura: z.string(),
    proporcao: z.number(), // altura/largura da captura
    titulo: z.string(),
    texto: z.string().optional(),
    clique: ponto,
    foco: z.object({x: z.number(), y: z.number(), w: z.number(), h: z.number()}),
    zoom: z.number().default(1.6),
  })).min(1).max(4),
  aviso: z.string().optional(),
  fecho: z.string(),
  assinatura: z.string(),
  trilha: z.string().optional(),
});
export type SaasDemoProps = z.infer<typeof saasDemoSchema>;

const ABRE = 84;
const PASSO = 132;
const FECHO = 96;
export const saasDemoFrames = (p: SaasDemoProps) => ABRE + p.passos.length * PASSO + FECHO;

const Passo: React.FC<{p: SaasDemoProps['passos'][number]; brand: ReturnType<typeof getBrand>; largura: number; url?: string; u: number; vertical: boolean}> = ({p, brand, largura, url, u, vertical}) => {
  const frame = useCurrentFrame();
  const altura = largura * p.proporcao + 44;
  const telaH = largura * p.proporcao;
  // cursor entra, clica no quadro 40; zoom até o foco entre 46 e 76; volta no fim
  const ease = Easing.bezier(0.45, 0, 0.2, 1);
  // No vertical a janela já começa ampliada e centrada no foco, senão a tela horizontal fica pequena.
  const z0 = vertical ? 1.3 : 1;
  const zMax = p.zoom * z0;
  const z = interpolate(frame, [46, 76, PASSO - 18, PASSO], [z0, zMax, zMax, z0 * 1.04], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const cx = p.foco.x + p.foco.w / 2;
  const cy = p.foco.y + p.foco.h / 2;
  const k = vertical ? 1 : interpolate(z, [z0, zMax], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // translate antes de scale: para centrar o foco, o deslocamento acompanha o zoom
  const tx = (0.5 - cx) * largura * z * k;
  const ty = (0.5 - cy) * telaH * z * k;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `translate(${tx}px, ${ty}px) scale(${z})`}}>
        <BrowserWindow largura={largura} altura={altura} brand={brand} url={url}>
          <Img src={staticFile(p.captura)} style={{width: largura, display: 'block'}} />
          <Spotlight x={p.foco.x * largura} y={p.foco.y * telaH} w={p.foco.w * largura} h={p.foco.h * telaH} start={44} fim={PASSO - 14} raio={10} opacidade={0.45} />
          <Cursor cor="#151917" pontos={[{f: 0, x: largura * 0.5, y: telaH * 1.05}, {f: 34, x: p.clique.x * largura, y: p.clique.y * telaH}, {f: 40, x: p.clique.x * largura, y: p.clique.y * telaH, clique: true}, {f: PASSO, x: p.clique.x * largura + 10, y: p.clique.y * telaH + 8}]} />
        </BrowserWindow>
      </div>
      <AbsoluteFill style={{justifyContent: vertical ? 'flex-end' : 'flex-start', alignItems: vertical ? 'center' : 'flex-end', padding: vertical ? `0 0 ${160 * u}px` : `${70 * u}px ${70 * u}px`}}>
        <Toast brand={brand} titulo={p.titulo} texto={p.texto} start={50} fim={PASSO - 6} escala={(vertical ? 2 : 1.6) * u} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SaasDemo: React.FC<SaasDemoProps> = (props) => {
  const brand = getBrand(props.marca);
  useBrandFonts(brand);
  const frame = useCurrentFrame();
  const {w, h, vertical, horizontal, u} = useLayout();
  const corpo = familia(brand, 'corpo');
  const largura = vertical ? w * 0.94 : horizontal ? w * 0.72 : w * 0.9;
  const fim = ABRE + props.passos.length * PASSO;

  return (
    <Acabamento brand={brand}>
      <AbsoluteFill style={{background: brand.cores.fundo}}>
        {props.trilha && <Trilha src={props.trilha} volume={0.7} />}
        <Sequence from={0} durationInFrames={ABRE + 10}>
          <Transicao saida="desfoque" fim={ABRE + 10} dur={14}>
            <AbsoluteFill style={{background: brand.cores.escuro, justifyContent: 'center', padding: w * 0.08, gap: 26 * u}}>
              <Label brand={brand} cor={brand.cores.destaque} tamanho={26 * u}>{props.categoria} · {props.contexto}</Label>
              <div style={{fontFamily: corpo, fontWeight: 600, fontSize: (vertical ? 140 : 130) * u, letterSpacing: '-0.04em', color: brand.cores.noEscuro, lineHeight: 1}}>
                <SplitChars texto={props.produto} start={6} porLetra={1} />
              </div>
              <Surge brand={brand} start={24}>
                <div style={{fontFamily: corpo, fontSize: (vertical ? 44 : 38) * u, color: brand.cores.noEscuro, opacity: 0.85, lineHeight: 1.3, maxWidth: 1250 * u}}>{props.desafio}</div>
              </Surge>
            </AbsoluteFill>
          </Transicao>
        </Sequence>
        {props.passos.map((p, i) => (
          <Sequence key={i} from={ABRE + i * PASSO} durationInFrames={PASSO + 8}>
            <Transicao entrada={i === 0 ? 'desfoque' : 'chicote'} saida="corte" fim={PASSO + 8} dur={10}>
              <BrandBackground brand={brand} />
              <Passo p={p} brand={brand} largura={largura} url={props.url} u={u} vertical={vertical} />
            </Transicao>
          </Sequence>
        ))}
        {props.aviso && (
          <Sequence from={ABRE} durationInFrames={props.passos.length * PASSO}>
            <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 40 * u}}>
              <div style={{fontFamily: familia(brand, 'mono'), fontSize: 20 * u, color: brand.cores.secundario, background: `${brand.cores.superficie}dd`, padding: `${8 * u}px ${16 * u}px`, borderRadius: 8 * u}}>{props.aviso}</div>
            </AbsoluteFill>
          </Sequence>
        )}
        <Sequence from={fim}>
          <Transicao entrada="iris" fim={FECHO + 20} dur={14}>
            <AbsoluteFill style={{background: brand.cores.escuro, justifyContent: 'center', alignItems: 'center', gap: 30 * u, padding: w * 0.08}}>
              <KineticTitle brand={brand} texto={props.fecho} start={8} tamanho={(vertical ? 96 : 84) * u} cor={brand.cores.noEscuro} escuro alinhamento="center" />
              <div style={{fontFamily: familia(brand, 'mono'), fontSize: 30 * u, color: brand.cores.destaque, opacity: interpolate(frame - fim, [30, 44], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{props.assinatura}</div>
            </AbsoluteFill>
          </Transicao>
        </Sequence>
      </AbsoluteFill>
    </Acabamento>
  );
};
