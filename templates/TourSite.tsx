import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, Freeze, interpolate, interpolateColors, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';
import {getBrand, type Brand} from '../brands';
import {familia, useBrandFonts} from '../components/BrandFonts';
import {Trilha} from '../components/audio/Trilha';
import {Lanca, mola, tranco} from '../animations/lanca';
import {Mascote, useMascote} from '../components/adesivo/Mascote';

/**
 * Tour de um site real em 16:9: o endereço vira a janela, uma câmera acompanha a navegação e, no fim,
 * a janela volta a ser o endereço. As tomadas vêm de capture/tour.mjs; cursor e cliques, do trilho gravado junto.
 * Todos os tempos são em batidas do vídeo.
 */
export const tourSiteSchema = z.object({
  marca: z.string(),
  bpm: z.number(),
  trilha: z.string().nullable(),
  batidas: z.number(),
  /** O que é digitado na abertura. Endereço só se o site já foi divulgado; senão, uma frase do site com `barra` e `fecho`. */
  endereco: z.string(),
  /** Texto da barra da janela e da pílula final. Sem eles, o endereço fica nos três lugares, com cadeado. */
  barra: z.string().optional(),
  fecho: z.string().optional(),
  /** Pasta em assets/ com desktop.mp4, desktop.json e as tomadas de celular. */
  tomadas: z.string(),
  tela: z.object({largura: z.number(), altura: z.number()}),
  /** Batida em que a página começa a rodar; batida em que sai para os celulares; volta e a batida da tomada em que retoma. */
  abre: z.number(), sai: z.number(), volta: z.number(), retoma: z.number(), fecha: z.number(),
  celulares: z.array(z.string()).length(3),
  /** [batida, zoom, x, y]: x e y são o ponto da página (em px da tela) que fica no centro. */
  camera: z.array(z.array(z.number()).length(4)),
  /** [batida, cor] do fundo atrás da janela. */
  fundos: z.array(z.tuple([z.number(), z.string()])),
});
type Props = z.infer<typeof tourSiteSchema>;

export const TOUR_FPS = 60;
export const tourFrames = (p: {bpm: number; batidas: number}) => Math.round((p.batidas * 60 * TOUR_FPS) / p.bpm);

const TINTA = '#16140F';
const CREME = '#F4EFE4';
const W = 1920, H = 1080, JL = 1664, BARRA = 56;
const suave = Easing.bezier(0.6, 0, 0.12, 1);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type Trilho = [number, number, number, number][];

const useTrilho = (src: string) => {
  const [t, setT] = useState<Trilho>([]);
  const [h] = useState(() => delayRender('trilho do cursor'));
  useEffect(() => {
    fetch(staticFile(src)).then((r) => r.json()).then(setT).catch((e) => console.error('Sem trilho do cursor: rode capture/tour.mjs', e)).finally(() => continueRender(h));
  }, [src, h]);
  return t;
};

const Celular: React.FC<{src: string; largura: number}> = ({src, largura: l}) => {
  const borda = l * 0.034, tela = l - borda * 2, topo = tela * 0.125;
  return (
    <div style={{width: l, padding: borda, boxSizing: 'border-box', background: TINTA, borderRadius: l * 0.15, boxShadow: '0 50px 90px -40px rgba(10,40,25,.55)'}}>
      <div style={{borderRadius: l * 0.118, overflow: 'hidden', background: CREME, position: 'relative'}}>
        <div style={{height: topo, position: 'relative', fontFamily: 'Geist, system-ui', fontWeight: 650, fontSize: tela * 0.042, color: TINTA}}>
          <span style={{position: 'absolute', left: tela * 0.1, top: topo * 0.36}}>9:41</span>
          <span style={{position: 'absolute', left: '50%', top: topo * 0.24, width: tela * 0.3, height: topo * 0.6, transform: 'translateX(-50%)', borderRadius: 99, background: TINTA}} />
          <svg style={{position: 'absolute', right: tela * 0.09, top: topo * 0.4}} width={tela * 0.075} height={tela * 0.036} viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke={TINTA} opacity=".5" /><rect x="2" y="2" width="16" height="8" rx="1.8" fill={TINTA} /><rect x="23" y="4" width="1.6" height="4" rx=".8" fill={TINTA} opacity=".5" /></svg>
        </div>
        <OffthreadVideo src={staticFile(src)} muted style={{width: tela, height: (tela * 844) / 390, display: 'block'}} />
      </div>
    </div>
  );
};

const Janela: React.FC<{p: Props; brand: Brand; trilho: Trilho; b: (n: number) => number}> = ({p, brand, trilho, b}) => {
  const f = useCurrentFrame();
  const {tela} = p;
  const k = JL / tela.largura;
  const JH = BARRA + tela.altura * k;
  const jx = (W - JL) / 2, jy = (H - JH) / 2;
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

  // m: 0 = só o endereço, 1 = janela inteira.
  const m = Math.min(interpolate(f, [b(p.abre - 1.9), b(p.abre + 0.15)], [0, 1], {...clamp, easing: suave}), interpolate(f, [b(p.fecha), b(p.fecha + 2.2)], [1, 0], {...clamp, easing: suave}));
  const nasce = mola((f - b(0.4)) / TOUR_FPS, 2.2, 0.62);
  const larg = lerp(860, JL, m), alt = lerp(116, JH, m), barra = lerp(116, BARRA, m);
  const x = lerp((W - 860) / 2, jx, m), y = lerp(800, jy, m);

  // Câmera: cada chave é o fim de um movimento; entre chaves iguais ela descansa.
  const cs = p.camera;
  let i = cs.findIndex((c) => b(c[0]) > f); if (i < 0) i = cs.length;
  const a = cs[Math.max(0, i - 1)], n = cs[Math.min(cs.length - 1, i)];
  const t = a === n ? 0 : suave(interpolate(f, [b(a[0]), b(n[0])], [0, 1], clamp));
  const zoom = Math.exp(lerp(Math.log(a[1]), Math.log(n[1]), t));
  const px = (c: number[]) => (c[1] === 1 ? W / 2 : jx + c[2] * k), py = (c: number[]) => (c[1] === 1 ? H / 2 : jy + BARRA + c[3] * k);
  // O centro segue o zoom, não o tempo: o ponto de interesse não escorrega durante o movimento.
  const mesmo = Math.abs(n[1] - a[1]) < 0.01;
  const u = mesmo ? t : (1 / a[1] - 1 / zoom) / (1 / a[1] - 1 / n[1]);
  const cx = lerp(px(a), px(n), u), cy = lerp(py(a), py(n), u);

  // Saída e volta (a cena dos celulares fica no meio).
  const foge = interpolate(f, [b(p.sai - 0.2), b(p.sai + 1.4)], [0, 1], {...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5)});
  const chega = interpolate(f, [b(p.volta), b(p.volta + 2)], [1, 0], {...clamp, easing: Easing.bezier(0.1, 0.8, 0.2, 1)});
  const segunda = f >= b(p.volta);
  const dy = segunda ? chega * 1150 : foge * -1150;

  const ini = b(p.abre), corte = b(p.volta) - b(p.retoma);
  const naTomada = Math.max(0, Math.min(trilho.length - 1, segunda ? f - corte : f - ini));
  const c = trilho[naTomada];
  let clique = 99; for (let d = 0; d < 30; d++) if (trilho[naTomada - d]?.[2]) { clique = d; break; }
  const visivel = interpolate(f, [ini + b(2.4), ini + b(3)], [0, 1], clamp) * interpolate(f, [b(p.fecha - 0.4), b(p.fecha)], [1, 0], clamp);
  const digitado = p.endereco.slice(0, Math.max(0, Math.floor(interpolate(f, [b(2), b(4.8)], [0, p.endereco.length], clamp))));
  const letra = lerp(50, 21, m);
  const aperta = tranco((f - b(5.4)) / TOUR_FPS, 3, 7) * 0.05;
  const conteudo = interpolate(m, [0.45, 0.85], [0, 1], clamp);

  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${W / 2 - cx * zoom}px, ${H / 2 - cy * zoom + dy}px) scale(${zoom})`}}>
      <div style={{position: 'absolute', left: x, top: y + (1 - nasce) * 330, width: larg, height: alt, transform: `scale(${1 - aperta})`, borderRadius: lerp(58, 20, Math.min(1, m * 1.6)), overflow: 'hidden', background: '#fff', boxShadow: `0 ${lerp(18, 60, m)}px ${lerp(40, 110, m)}px -${lerp(22, 46, m)}px rgba(16,40,28,.5), 0 0 0 1px rgba(22,20,15,.1)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: barra, background: interpolateColors(m, [0, 1], ['#ffffff', '#EAE4D6']), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'absolute', left: 24, display: 'flex', gap: 10, opacity: interpolate(m, [0.6, 1], [0, 1], clamp)}}>
            {['#F0685A', '#F2B93B', '#4CC26A'].map((q) => <span key={q} style={{width: 14, height: 14, borderRadius: 99, background: q}} />)}
          </div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: letra * 0.42, height: barra * 0.64, minWidth: lerp(0, 560, m), borderRadius: 99, background: `rgba(255,255,255,${m})`, fontFamily: familia(brand, 'corpo'), fontWeight: 560, fontSize: letra, letterSpacing: '-0.02em', color: TINTA, whiteSpace: 'pre'}}>
            {!p.barra && <svg width={letra * 0.72} height={letra * 0.72} viewBox="0 0 24 24" fill="none" stroke="#017F4F" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>}
            <span style={{opacity: p.barra ? interpolate(m, [0.15, 0.4], [1, 0], clamp) : 1}}>{f >= b(p.fecha) && p.fecho ? p.fecho : digitado}{f < b(5.6) && <span style={{color: brand.cores.primaria, opacity: digitado.length < p.endereco.length || f % 36 < 20 ? 1 : 0}}>|</span>}</span>
          </div>
          {p.barra && <span style={{position: 'absolute', left: 0, right: 0, textAlign: 'center', fontFamily: familia(brand, 'corpo'), fontWeight: 620, fontSize: 21, letterSpacing: '-0.02em', color: TINTA, opacity: interpolate(m, [0.6, 0.95], [0, 1], clamp)}}>{p.barra}</span>}
        </div>
        <div style={{position: 'absolute', left: 0, top: barra, width: larg, height: Math.max(0, alt - barra), overflow: 'hidden', background: CREME}}>
          <div style={{position: 'absolute', left: (larg - JL) / 2, top: 0, width: JL, height: tela.altura * k, opacity: conteudo}}>
            {/* Enquanto a janela cresce, a página espera no primeiro quadro (carregada, com a entrada segurada). */}
            {f < ini && <Freeze frame={0}><OffthreadVideo src={staticFile(`${p.tomadas}/desktop.mp4`)} muted style={{width: JL, height: tela.altura * k, display: 'block'}} /></Freeze>}
            <Sequence from={ini} durationInFrames={b(p.sai + 1.5) - ini} layout="none"><OffthreadVideo src={staticFile(`${p.tomadas}/desktop.mp4`)} muted style={{width: JL, height: tela.altura * k, display: 'block'}} /></Sequence>
            <Sequence from={b(p.volta)} durationInFrames={b(p.fecha + 2.4) - b(p.volta)} layout="none"><OffthreadVideo src={staticFile(`${p.tomadas}/desktop.mp4`)} startFrom={b(p.retoma)} muted style={{width: JL, height: tela.altura * k, display: 'block'}} /></Sequence>
          </div>
        </div>
      </div>
      {c && visivel > 0 && (
        <div style={{position: 'absolute', left: jx + c[0] * k, top: jy + BARRA + c[1] * k, opacity: visivel}}>
          {clique < 28 && <div style={{position: 'absolute', left: -46, top: -46, width: 92, height: 92, boxSizing: 'border-box', borderRadius: 99, border: `${5 * (1 - clique / 28)}px solid ${brand.cores.primaria}`, background: `rgba(1,199,124,${0.25 * (1 - clique / 28)})`, transform: `scale(${0.25 + Easing.out(Easing.cubic)(clique / 28) * 0.85})`}} />}
          <svg width={40} height={46} viewBox="0 0 20 23" style={{position: 'absolute', left: -4, top: -3, overflow: 'visible', transformOrigin: '4px 3px', transform: `scale(${1 - 0.18 * Math.exp(-((clique - 3) ** 2) / 14)})`, filter: 'drop-shadow(0 3px 4px rgba(0,0,0,.28))'}}>
            <path d="M2 1.5v17.2l4.5-4.2 2.9 6.6 3.2-1.4-2.9-6.4h6.2z" fill={TINTA} stroke="#fff" strokeWidth={1.7} strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  );
};

/** Mascote e nome acima do endereço: abre e fecha o vídeo. */
const Assinatura: React.FC<{brand: Brand; vetor: ReturnType<typeof useMascote>; em: number; sai?: number; pulso: number}> = ({brand, vetor, em, sai, pulso}) => {
  const f = useCurrentFrame();
  const olha = f > em + 60 ? 22 : 0;
  return (
    <>
      <Lanca em={em} de={{y: 520, escala: 0.7, rot: -10}} sai={sai} para={{y: -700}} hz={1.9} amort={0.56} style={{position: 'absolute', left: 750, top: 88}}><Mascote vetor={vetor} tam={420} cor={brand.cores.primaria} aperto={pulso * 0.03} olhar={[0, olha]} /></Lanca>
      <Lanca em={em < 0 ? em : em + 8} de={{y: 420, escala: 0.8}} sai={sai} para={{y: -760}} hz={2.1} amort={0.6} style={{position: 'absolute', left: 0, top: 540, width: W, textAlign: 'center', fontFamily: familia(brand, 'corpo'), fontWeight: 800, fontSize: 196, lineHeight: 1, letterSpacing: '-0.055em', color: TINTA}}>{brand.nome.toLowerCase()}</Lanca>
    </>
  );
};

export const TourSite: React.FC<Props> = (p) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const brand = getBrand(p.marca);
  useBrandFonts(brand);
  const vetor = useMascote(p.marca);
  const trilho = useTrilho(`${p.tomadas}/desktop.json`);
  const qb = (60 / p.bpm) * TOUR_FPS;
  const b = (n: number) => Math.round(n * qb);
  // Curva sem salto: o mascote grande respira na batida, não treme.
  const pulso = ((1 + Math.cos((Math.PI * f) / qb)) / 2) ** 1.5;
  const passos = p.fundos.flatMap(([q, cor], i) => (i ? [[b(q) - 16, p.fundos[i - 1][1]], [b(q) + 16, cor]] : [[-1, cor]])) as [number, string][];
  const fundo = interpolateColors(f, passos.map((x) => x[0]), passos.map((x) => x[1]));
  // A luz do fundo some nas seções escuras: a janela se funde com a noite da página.
  const [vr, vg, vb] = (fundo.match(/[\d.]+/g) ?? ['255', '255', '255']).map(Number);
  const luz = interpolate(0.3 * vr + 0.59 * vg + 0.11 * vb, [30, 170], [0, 0.42], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cel = [{l: 372, x: 322, y: 178, r: -4, e: 0.5}, {l: 430, x: 745, y: 84, r: 0, e: 0}, {l: 372, x: 1226, y: 178, r: 4, e: 1}];
  return (
    <AbsoluteFill style={{background: fundo, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 65% at 50% 38%, rgba(255,255,255,${luz}), transparent)`}} />
      {f < b(p.abre + 1) && <Assinatura brand={brand} vetor={vetor} em={-60} sai={b(p.abre - 2)} pulso={pulso} />}
      {f >= b(p.fecha) && <Assinatura brand={brand} vetor={vetor} em={b(p.fecha + 1)} pulso={pulso} />}
      {f >= b(p.sai) && f < b(p.volta + 2) && [0, 2, 1].map((i) => (
        <Sequence key={i} from={b(p.sai)} layout="none">
          <Lanca em={b(0.3 + cel[i].e)} de={{y: 1150, rot: cel[i].r * 3}} fica={{rot: cel[i].r}} sai={b(p.volta - p.sai) - 4 + i * 3} para={{y: -1250}} hz={1.5} amort={0.72} boia={4} fase={i * 2} style={{position: 'absolute', left: cel[i].x, top: cel[i].y}}>
            <Celular src={`${p.tomadas}/${p.celulares[i]}.mp4`} largura={cel[i].l} />
          </Lanca>
        </Sequence>
      ))}
      {(f < b(p.sai + 1.5) || f >= b(p.volta)) && <Janela p={p} brand={brand} trilho={trilho} b={b} />}
      {p.trilha && <Trilha src={p.trilha} volume={1} fadeIn={4} fadeOut={Math.min(50, durationInFrames)} />}
    </AbsoluteFill>
  );
};
