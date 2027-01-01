import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Freeze, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';
import {getBrand, type Brand} from '../brands';
import {familia, useBrandFonts} from '../components/BrandFonts';
import {mola} from '../animations/lanca';

/**
 * Explicação de um site com narração, em 16:9 (página de computador e cursor) ou 9:16 (página de celular e toque): retrato de quem fala, que encolhe até o lugar da própria foto
 * na página, navegação gravada por capture/tour.mjs, câmera dentro da janela e legenda palavra por palavra.
 * Todos os tempos são segundos da narração; `folga` é o silêncio antes da primeira palavra.
 */
const palavra = z.object({texto: z.string(), inicio: z.number(), fim: z.number()});
export const tourNarradoSchema = z.object({
  marca: z.string(),
  voz: z.string(),
  foto: z.string(),
  logo: z.string(),
  folga: z.number(),
  /** Segundos de vídeo, contando a folga e o respiro final. */
  duracao: z.number(),
  abertura: z.object({titulo: z.string(), enfase: z.string(), apoio: z.string()}),
  fecho: z.object({titulo: z.string(), enfase: z.string(), endereco: z.string(), nota: z.string()}),
  /** Pasta em assets/ com <tomada>.mp4 e <tomada>.json. */
  tomadas: z.string(),
  tomada: z.string().optional(),
  tela: z.object({largura: z.number(), altura: z.number()}),
  /** Retângulo da foto na página (x, y, lado), em px, para onde o retrato da abertura voa. */
  fotoNaPagina: z.tuple([z.number(), z.number(), z.number()]),
  /** Primeira tela da gravação sem a foto, para ela não aparecer duas vezes enquanto o retrato voa. */
  semFoto: z.string().optional(),
  /** Narração em que a gravação começa a andar e em que a janela vai embora. */
  abre: z.number(), fecha: z.number(),
  /** [segundo, zoom, x, y]: fim de cada movimento; x e y são o ponto da tela gravada que vai para o centro. */
  camera: z.array(z.array(z.number()).length(4)),
  etapas: z.array(z.object({de: z.number(), ate: z.number(), numero: z.string(), texto: z.string()})),
  conversa: z.object({de: z.number(), ate: z.number(), texto: z.string()}).nullable(),
  lista: z.object({de: z.number(), ate: z.number(), titulo: z.string(), itens: z.array(z.object({em: z.number(), texto: z.string()}))}).nullable(),
  legendas: z.array(z.array(palavra)),
});
type Props = z.infer<typeof tourNarradoSchema>;

export const NARRADO_FPS = 60;
export const narradoFrames = (p: {duracao: number}) => Math.round(p.duracao * NARRADO_FPS);

const DEITADO = {
  toque: false, JL: 1504, JX: 208, JY: 36, BARRA: 44, url: 17,
  foto: {x: 1080, y: 150, l: 700}, faixa: [620, 830], texto: [150, 150, 190, 880], tam: 124, apoio: 36,
  legenda: {left: 400, width: 1120, top: 934, height: 118, fontSize: 42}, etapa: {left: 208, top: 957}, etapaTam: 72,
  conversa: {right: 250, top: 250, width: 700}, conversaTam: 33, lista: {right: 250, top: 190, width: 640}, listaTam: 35, nota: 26, notaL: 800,
};
/** Story: tudo entre 190 e 1670 px, longe da interface do Instagram. */
const EM_PE: typeof DEITADO = {
  toque: true, JL: 880, JX: 100, JY: 215, BARRA: 52, url: 23,
  foto: {x: 270, y: 190, l: 720}, faixa: [700, 860], texto: [90, 960, 945, 900], tam: 128, apoio: 42,
  legenda: {left: 80, width: 920, top: 1535, height: 130, fontSize: 50}, etapa: {left: 100, top: 1464}, etapaTam: 58,
  conversa: {right: 140, top: 760, width: 800}, conversaTam: 39, lista: {right: 140, top: 400, width: 800}, listaTam: 44, nota: 29, notaL: 900,
};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const suave = Easing.bezier(0.6, 0, 0.12, 1);
const sai = Easing.bezier(0.16, 1, 0.3, 1);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** x, y, clique, rolagem e, nas gravações novas, dedo apoiado. */
type Trilho = [number, number, number, number, number?][];

const useTrilho = (src: string) => {
  const [t, setT] = useState<Trilho>([]);
  const [h] = useState(() => delayRender('trilho do cursor'));
  useEffect(() => {
    fetch(staticFile(src)).then((r) => r.json()).then(setT).catch((e) => console.error('Sem trilho do cursor: rode capture/tour.mjs', e)).finally(() => continueRender(h));
  }, [src, h]);
  return t;
};

/** Título que entra e sai pelo desfoque, palavra por palavra. */
const Titulo: React.FC<{brand: Brand; s: number; em: number; ate?: number; texto: string; enfase: string; tam: number}> = ({brand, s, em, ate = 1e9, texto, enfase, tam}) => {
  const linhas = [{t: texto, e: false}, {t: enfase, e: true}];
  let i = 0;
  return (
    <div style={{fontFamily: familia(brand, 'titulo'), fontWeight: 560, fontSize: tam, lineHeight: 1.06, letterSpacing: '-0.025em', color: brand.cores.texto}}>
      {linhas.map((l) => (
        <div key={l.t} style={l.e ? {fontFamily: familia(brand, 'enfase'), fontStyle: 'italic', color: brand.cores.primaria} : undefined}>
          {l.t.split(' ').map((w, j) => {
            const n = i++;
            const a = interpolate(s, [em + n * 0.09, em + n * 0.09 + 0.7], [0, 1], {...clamp, easing: sai});
            const z = interpolate(s, [ate + n * 0.03, ate + n * 0.03 + 0.35], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
            return <span key={j} style={{display: 'inline-block', whiteSpace: 'pre', opacity: a * (1 - z), filter: `blur(${(1 - a) * 12 + z * 10}px)`, transform: `translateY(${(1 - a) * 0.35 - z * 0.2}em)`}}>{w + ' '}</span>;
          })}
        </div>
      ))}
    </div>
  );
};

const Legenda: React.FC<{brand: Brand; s: number; frases: Props['legendas']; L: typeof DEITADO}> = ({brand, s, frases, L}) => {
  const i = frases.findIndex((f, k) => s >= f[0].inicio - 0.12 && s < Math.min(f[f.length - 1].fim + 0.5, frases[k + 1] ? frases[k + 1][0].inicio - 0.12 : 1e9));
  if (i < 0) return null;
  const f = frases[i];
  const a = interpolate(s, [f[0].inicio - 0.12, f[0].inicio + 0.1], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', ...L.legenda, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', textWrap: 'balance', fontFamily: familia(brand, 'corpo'), fontWeight: 560, lineHeight: 1.22, letterSpacing: '-0.02em', opacity: a}}>
      <div>
        {f.map((w, k) => <span key={k} style={{color: s >= w.inicio - 0.04 ? brand.cores.texto : '#8A7A84'}}>{w.texto}{k < f.length - 1 ? ' ' : ''}</span>)}
      </div>
    </div>
  );
};

const Janela: React.FC<{p: Props; brand: Brand; trilho: Trilho; s: number; L: typeof DEITADO}> = ({p, brand, trilho, s, L}) => {
  const f = useCurrentFrame();
  const {JL, JX, JY, BARRA} = L;
  const arquivo = `${p.tomadas}/${p.tomada ?? 'desktop'}.mp4`;
  const k = JL / p.tela.largura, JH = p.tela.altura * k;
  const ini = Math.round((p.abre + p.folga) * NARRADO_FPS);
  const n = Math.max(0, Math.min(trilho.length - 1, f - ini));
  const c = trilho[n];
  let clique = 99; for (let d = 0; d < 30; d++) if (trilho[n - d]?.[2]) { clique = d; break; }

  const cs = p.camera;
  let i = cs.findIndex((q) => q[0] > s); if (i < 0) i = cs.length;
  const a = cs[Math.max(0, i - 1)], b = cs[Math.min(cs.length - 1, i)];
  const t = a === b ? 0 : suave(interpolate(s, [a[0], b[0]], [0, 1], clamp));
  const zoom = Math.exp(lerp(Math.log(a[1]), Math.log(b[1]), t));
  // A câmera nunca mostra além da borda da página: o centro é preso ao que cabe no zoom.
  const prende = (q: number[]) => [Math.max(p.tela.largura / 2 / q[1], Math.min(p.tela.largura * (1 - 0.5 / q[1]), q[2])), Math.max(p.tela.altura / 2 / q[1], Math.min(p.tela.altura * (1 - 0.5 / q[1]), q[3]))];
  const [ax, ay] = prende(a), [bx, by] = prende(b);
  const u = Math.abs(b[1] - a[1]) < 0.01 ? t : (1 / a[1] - 1 / zoom) / (1 / a[1] - 1 / b[1]);
  const cx = lerp(ax, bx, u), cy = lerp(ay, by, u);

  const entra = interpolate(s, [p.abre - 1.1, p.abre + 0.1], [0, 1], {...clamp, easing: sai});
  const vai = interpolate(s, [p.fecha, p.fecha + 0.8], [0, 1], {...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5)});
  const mostraCursor = interpolate(s, [p.abre + 3.6, p.abre + 4.1], [0, 1], clamp);
  // No celular o toque só aparece perto de um dedo apoiado; some entre um gesto e outro.
  let toque = 0; for (let d = -16; d <= 16; d++) if (trilho[n + d]?.[4]) toque = Math.max(toque, 1 - Math.max(0, Math.abs(d) - 4) / 12);
  const video = {width: JL, height: JH, display: 'block'} as const;
  return (
    <div style={{position: 'absolute', left: JX, top: JY, width: JL, height: JH + BARRA, opacity: interpolate(entra, [0, 0.4], [0, 1], clamp), transform: `translateY(${(1 - entra) * 160 - vai * 1100}px) scale(${lerp(0.94, 1, entra)})`, borderRadius: 20, overflow: 'hidden', background: '#fff', boxShadow: '0 50px 90px -46px rgba(46,26,37,.55), 0 0 0 1px rgba(46,26,37,.1)'}}>
      <div style={{height: BARRA, background: brand.cores.destaque, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
        <div style={{position: 'absolute', left: 20, display: 'flex', gap: 9}}>{[0, 1, 2].map((q) => <span key={q} style={{width: 12, height: 12, borderRadius: 99, background: brand.cores.fio}} />)}</div>
        <div style={{height: L.BARRA - 16, padding: '0 28px', borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', fontFamily: familia(brand, 'corpo'), fontWeight: 500, fontSize: L.url, color: brand.cores.texto}}>{p.fecho.endereco}</div>
      </div>
      <div style={{position: 'relative', width: JL, height: JH, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${JL / 2 - cx * k * zoom}px, ${JH / 2 - cy * k * zoom}px) scale(${zoom})`}}>
          {f < ini && <Freeze frame={0}><OffthreadVideo src={staticFile(arquivo)} muted style={video} /></Freeze>}
          <Sequence from={ini} layout="none"><OffthreadVideo src={staticFile(arquivo)} muted style={video} /></Sequence>
          {p.semFoto && s < p.abre + 0.72 && <Img src={staticFile(p.semFoto)} style={{...video, position: 'absolute', left: 0, top: 0}} />}
          {L.toque && c && toque > 0 && (
            <div style={{position: 'absolute', left: c[0] * k - 42, top: c[1] * k - 42, width: 84, height: 84, boxSizing: 'border-box', borderRadius: 99, background: 'rgba(168,76,107,.45)', border: '4px solid rgba(255,255,255,.9)', boxShadow: '0 6px 18px rgba(20,8,15,.35)', opacity: toque, transform: `scale(${(1.35 - 0.35 * toque) * (c[4] ? 0.86 : 1)})`}} />
          )}
          {!L.toque && c && mostraCursor > 0 && (
            <div style={{position: 'absolute', left: c[0] * k, top: c[1] * k, opacity: mostraCursor, transform: `scale(${1 / Math.sqrt(zoom)})`, transformOrigin: '0 0'}}>
              {clique < 28 && <div style={{position: 'absolute', left: -44, top: -44, width: 88, height: 88, boxSizing: 'border-box', borderRadius: 99, border: `${5 * (1 - clique / 28)}px solid ${brand.cores.primaria2}`, background: `rgba(168,76,107,${0.28 * (1 - clique / 28)})`, transform: `scale(${0.25 + Easing.out(Easing.cubic)(clique / 28) * 0.85})`}} />}
              <svg width={40} height={46} viewBox="0 0 20 23" style={{position: 'absolute', left: -4, top: -3, overflow: 'visible', transformOrigin: '4px 3px', transform: `scale(${1 - 0.18 * Math.exp(-((clique - 3) ** 2) / 14)})`, filter: 'drop-shadow(0 3px 4px rgba(0,0,0,.3))'}}>
                <path d="M2 1.5v17.2l4.5-4.2 2.9 6.6 3.2-1.4-2.9-6.4h6.2z" fill={brand.cores.escuro} stroke="#fff" strokeWidth={1.7} strokeLinejoin="round" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const cartao = (s: number, de: number, ate: number) => {
  const e = s < de ? 0 : mola(s - de, 1.9, 0.78);
  const z = interpolate(s, [ate - 0.35, ate], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  return {opacity: interpolate(s, [de, de + 0.18], [0, 1], clamp) * (1 - z), transform: `translateY(${(1 - e) * 90 + z * 30}px) scale(${0.92 + e * 0.08 - z * 0.04})`};
};

export const TourNarrado: React.FC<Props> = (p) => {
  const f = useCurrentFrame();
  const brand = getBrand(p.marca);
  useBrandFonts(brand);
  const trilho = useTrilho(`${p.tomadas}/${p.tomada ?? 'desktop'}.json`);
  const s = f / NARRADO_FPS - p.folga;
  const {width, height} = useVideoConfig();
  const L = height > width ? EM_PE : DEITADO;
  const {JL, JX, JY, BARRA} = L;
  const k = JL / p.tela.largura;
  const corpo = familia(brand, 'corpo');

  // Retrato: grande na abertura; voa até o lugar da foto na página; volta grande no fecho.
  const voo = interpolate(s, [p.abre - 1.1, p.abre + 0.35], [0, 1], {...clamp, easing: suave});
  const [fx, fy, fl] = p.fotoNaPagina;
  const nasce = interpolate(s, [-p.folga, 0.7], [0, 1], {...clamp, easing: sai});
  const volta = interpolate(s, [p.fecha + 0.35, p.fecha + 1.4], [0, 1], {...clamp, easing: sai});
  const noFim = s >= p.fecha;
  const G = L.foto;
  const lado = noFim ? G.l : lerp(G.l, fl * k, voo);
  const px = noFim ? G.x : lerp(G.x, JX + fx * k, voo);
  const py = noFim ? G.y + (1 - volta) * 320 : lerp(G.y, JY + BARRA + fy * k, voo);
  const visFoto = noFim ? interpolate(volta, [0, 0.5], [0, 1], clamp) : interpolate(s, [p.abre + 0.72, p.abre + (L.toque ? 1.05 : 0.8)], [1, 0], clamp);
  const respiro = noFim ? 1.06 - 0.03 * volta : lerp(1.1 - 0.05 * nasce - 0.004 * Math.max(0, s), 1, voo);
  const bloco = noFim ? volta : 1 - interpolate(s, [p.abre - 1.3, p.abre - 0.4], [0, 1], {...clamp, easing: suave});

  const apoio = (em: number, ate = 1e9): React.CSSProperties => ({opacity: interpolate(s, [em, em + 0.6], [0, 1], clamp) * interpolate(s, [ate, ate + 0.35], [1, 0], clamp), transform: `translateY(${(1 - interpolate(s, [em, em + 0.8], [0, 1], {...clamp, easing: sai})) * 24}px)`});
  const etapa = p.etapas.find((e) => s >= e.de && s < e.ate);
  const F = p.fecha + 0.6;

  return (
    <AbsoluteFill style={{background: brand.cores.fundo, overflow: 'hidden'}}>
      <div style={{position: 'absolute', right: 0, top: 0, width: L.faixa[0] * bloco, height: L.faixa[1], background: brand.cores.destaque}} />

      {s < p.abre + 0.2 && (
        <div style={{position: 'absolute', left: L.texto[0], top: L.texto[1], width: L.texto[3]}}>
          {!L.toque && <Img src={staticFile(p.logo)} style={{width: 300, display: 'block', marginLeft: -12, marginBottom: 60, ...apoio(-1.3, p.abre - 1.2)}} />}
          <Titulo brand={brand} s={s} em={-0.55} ate={p.abre - 1.3} texto={p.abertura.titulo} enfase={p.abertura.enfase} tam={L.tam} />
          <div style={{marginTop: 36, width: L.toque ? 860 : 720, fontFamily: corpo, fontSize: L.apoio, lineHeight: 1.4, color: brand.cores.secundario, ...apoio(1.0, p.abre - 1.25)}}>{p.abertura.apoio}</div>
        </div>
      )}

      {s > p.abre - 1.2 && s < p.fecha + 0.9 && <Janela p={p} brand={brand} trilho={trilho} s={s} L={L} />}

      {visFoto > 0 && (
        <div style={{position: 'absolute', left: px, top: py, width: lado, height: lado, opacity: visFoto, borderRadius: lerp(40, 28 * k, noFim ? 0 : voo), overflow: 'hidden', boxShadow: `0 50px 90px -50px rgba(46,26,37,${0.6 * (noFim ? 1 : 1 - voo)})`}}>
          <Img src={staticFile(p.foto)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${respiro})`}} />
        </div>
      )}

      {p.conversa && s >= p.conversa.de && s < p.conversa.ate && (
        <div style={{position: 'absolute', ...L.conversa, transformOrigin: '100% 100%', ...cartao(s, p.conversa.de, p.conversa.ate)}}>
          <div style={{background: '#fff', borderRadius: '30px 30px 8px 30px', padding: '34px 40px 36px', boxShadow: '0 50px 90px -30px rgba(20,8,15,.75)', fontFamily: corpo, fontSize: L.conversaTam, lineHeight: 1.42, letterSpacing: '-0.01em', color: brand.cores.texto}}>
            {p.conversa.texto}
          </div>
        </div>
      )}

      {p.lista && s >= p.lista.de && s < p.lista.ate && (
        <div style={{position: 'absolute', ...L.lista, ...cartao(s, p.lista.de, p.lista.ate)}}>
          <div style={{background: '#fff', borderRadius: 30, padding: '40px 46px 44px', boxShadow: '0 50px 90px -30px rgba(20,8,15,.75)'}}>
            <div style={{fontFamily: familia(brand, 'titulo'), fontWeight: 560, fontSize: L.listaTam * 1.3, lineHeight: 1.12, letterSpacing: '-0.02em', color: brand.cores.texto}}>{p.lista.titulo}</div>
            {p.lista.itens.map((it) => {
              const a = interpolate(s, [it.em - 0.1, it.em + 0.35], [0, 1], {...clamp, easing: sai});
              return (
                <div key={it.texto} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 24, fontFamily: corpo, fontWeight: 560, fontSize: L.listaTam, letterSpacing: '-0.015em', color: brand.cores.texto, opacity: a, transform: `translateX(${(1 - a) * 30}px)`}}>
                  <span style={{width: 26 * a, height: 4, borderRadius: 9, background: brand.cores.primaria}} />{it.texto}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {etapa && (
        <div key={etapa.numero} style={{position: 'absolute', ...L.etapa, display: 'flex', alignItems: 'center', gap: 18, opacity: interpolate(s, [etapa.de, etapa.de + 0.3, etapa.ate - 0.25, etapa.ate], [0, 1, 1, 0], clamp)}}>
          <span style={{width: L.etapaTam, height: L.etapaTam, borderRadius: 99, background: brand.cores.primaria, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: familia(brand, 'titulo'), fontWeight: 560, fontSize: L.etapaTam * 0.55, transform: `scale(${0.7 + 0.3 * mola(Math.max(0, s - etapa.de), 2.2, 0.7)})`}}>{etapa.numero}</span>
          <span style={{fontFamily: familia(brand, 'titulo'), fontWeight: 560, fontSize: 38, letterSpacing: '-0.02em', color: brand.cores.primaria}}>{etapa.texto}</span>
        </div>
      )}

      {s >= p.fecha && (
        <div style={{position: 'absolute', left: L.texto[0], top: L.texto[2], width: L.texto[3]}}>
          <Titulo brand={brand} s={s} em={F} texto={p.fecho.titulo} enfase={p.fecho.enfase} tam={L.tam} />
          <div style={{marginTop: L.toque ? 34 : 48, display: 'inline-flex', alignItems: 'center', height: 88, padding: '0 42px', borderRadius: 24, background: brand.cores.primaria, color: '#fff', fontFamily: corpo, fontWeight: 600, fontSize: 36, letterSpacing: '-0.01em', ...apoio(F + 0.8)}}>{p.fecho.endereco}</div>
          <div style={{marginTop: L.toque ? 28 : 40, width: L.notaL, fontFamily: corpo, fontSize: L.nota, lineHeight: 1.45, color: brand.cores.secundario, ...apoio(F + 1.3)}}>{p.fecho.nota}</div>
        </div>
      )}

      <Legenda brand={brand} s={s} frases={p.legendas} L={L} />
      <Sequence from={Math.round(p.folga * NARRADO_FPS)} layout="none"><Audio src={staticFile(p.voz)} /></Sequence>
    </AbsoluteFill>
  );
};
