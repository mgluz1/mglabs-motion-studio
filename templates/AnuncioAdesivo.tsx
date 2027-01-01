import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';
import {getBrand, type Brand} from '../brands';
import {familia, useBrandFonts} from '../components/BrandFonts';
import {Trilha} from '../components/audio/Trilha';
import {Cena, Lanca, mola, tranco} from '../animations/lanca';
import {Fundo, Orbitas, Raios, Reticula} from '../components/adesivo/Fundo';
import {Estouro, Faisca, Impacto, Rabisco, Toque} from '../components/adesivo/Enfeites';
import {Mascote, useMascote} from '../components/adesivo/Mascote';
import {TituloAdesivo} from '../components/adesivo/Titulo';
import {AdesivoPasta, AdesivoTexto, AdesivoX, Bolha, CartaoItem, CapaItem, Etiqueta, Icone, LogoX, TINTA, type Item} from '../components/adesivo/Pecas';

/**
 * Anúncio 16:9 de app em linguagem de adesivo: cor chapada por cena, título lançado palavra por palavra,
 * interface do produto no centro e corte seco na batida. Uma ideia por cena.
 * Usa 60 qps: o movimento é rápido e a 30 qps ele estroba.
 */
const itemSchema = z.object({titulo: z.string(), dominio: z.string(), tipo: z.string(), cor: z.string(), capa: z.enum(['diagrama', 'video', 'terminal', 'grade', 'ramos', 'texto']), fundo: z.string(), imagem: z.string().optional(), aspecto: z.number().optional()});

export const anuncioAdesivoSchema = z.object({
  marca: z.string(),
  bpm: z.number(),
  trilha: z.string().nullable(),
  /** Batidas por cena, para encaixar na estrutura de uma música. Sem isso, vale CENAS. */
  cenas: z.record(z.string(), z.number()).optional(),
  /** Remapa momentos dentro da cena: pares [batida original, batida nova]. Comece em [0,0] e [1,1]. */
  marcas: z.record(z.string(), z.array(z.array(z.number()))).optional(),
  gancho: z.object({titulo: z.string(), apoio: z.string()}),
  dor: z.object({titulo: z.string(), post: z.string()}),
  perda: z.object({titulo: z.string(), busca: z.string(), vazio: z.string()}),
  virada: z.object({frase: z.string()}),
  colar: z.object({titulo: z.string(), link: z.string(), confirma: z.string(), apoio: z.string()}),
  tipos: z.object({titulo: z.string(), filtros: z.array(z.string()).length(4)}),
  perguntar: z.object({titulo: z.string(), pergunta: z.string(), resposta: z.string(), motivo: z.string()}),
  /** `tipo` mostra as capas daquele tipo (só no vertical). */
  desfile: z.array(z.object({texto: z.string(), cor: z.string(), tipo: z.string().optional()})).length(4),
  fecho: z.object({titulo: z.string(), cta: z.string(), apoio: z.string().nullable()}),
  /** O primeiro item é o link colado na demonstração e o que a busca encontra depois. */
  itens: z.array(itemSchema).min(6),
});
export type Props = z.infer<typeof anuncioAdesivoSchema>;

export const ANUNCIO_FPS = 60;
/** Batidas de cada cena. A soma define a duração. */
export const CENAS = {gancho: 6, dor: 5, perda: 5, virada: 6, colar: 10, tipos: 9, perguntar: 9, desfile: 4, fecho: 10};
type Cenas = typeof CENAS;
export const anuncioFrames = (bpm: number, cenas: Partial<Cenas> = {}) => Math.round((Object.values({...CENAS, ...cenas}).reduce((a, b) => a + b, 0) * 60 * ANUNCIO_FPS) / bpm);

/** O primeiro elemento da cena já está no ar quando o corte acontece: nenhum quadro fica vazio. */
export const JA = -7;

export const CREME = '#FEF3E0';
export const MENTA = '#C5FBDA';
export const VERDE = '#01C77C';
export const FLORESTA = '#016B29';
export const AMARELO = '#FED45E';
export const LILAS = '#DCB5FF';

export type CenaProps = {p: Props; brand: Brand; vetor: ReturnType<typeof useMascote>; dur: number; b: (n: number) => number};

export const em = (x: number, y: number, w?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w});

export const useBatida = (b: (n: number) => number) => {
  const f = useCurrentFrame();
  const q = b(1);
  /** Compasso sem salto: sobe e desce em curva, com o topo na batida. `n` = a cada quantas batidas. Para peças grandes e vizinhas. */
  const suave = (n = 1) => ((1 + Math.cos((2 * Math.PI * f) / (q * n))) / 2) ** 1.5;
  return {f, suave, pulso: Math.exp(-(f % q) / (q * 0.2)), s: (n: number) => (f - b(n)) / ANUNCIO_FPS};
};

export const Tracos: React.FC<{x: number; y: number; giro?: number; abre?: number}> = ({x, y, giro = 0, abre = 0}) => (
  <svg style={{...em(x, y), overflow: 'visible'}} width={140} height={120}>
    <g transform={`rotate(${giro} 70 60) translate(${-abre * 10} ${-abre * 10})`} fill="none" stroke={TINTA} strokeWidth={6} strokeLinecap="round"><path d="M4 94A190 190 0 0 1 92 4" /><path d={`M40 ${104 - abre * 6}A170 170 0 0 1 136 18`} /></g>
  </svg>
);

export const Marca: React.FC<{brand: Brand; vetor: CenaProps['vetor']; tam: number; cor?: string}> = ({brand, vetor, tam, cor = TINTA}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: tam * 0.16}}>
    <Mascote vetor={vetor} tam={tam} cor={VERDE} />
    <span style={{fontFamily: familia(brand, 'corpo'), fontWeight: 800, fontSize: tam * 0.86, letterSpacing: '-0.05em', color: cor, lineHeight: 1}}>{brand.nome.toLowerCase()}</span>
  </div>
);

/** Bolha com o mascote e os adesivos soltos dentro dela. Abre e fecha o anúncio. */
export const BolhaDev: React.FC<CenaProps & {x: number; y: number; d: number; adesivos: number[]; entra?: number; /** Troca os três adesivos (dir. alto, esq. baixo, dir. baixo). */ pecas?: React.ReactNode[]; semBolha?: boolean}> = ({brand, vetor, x, y, d, adesivos, entra = -99, pecas, semBolha, b}) => {
  const {f, suave} = useBatida(b);
  const k = d / 980;
  const t = f / ANUNCIO_FPS;
  // Flutuação em transform: left/top são arredondados para pixels inteiros e a peça andaria em degraus.
  const flutua = (atraso: number, amp: number) => `translate(${(Math.sin((t - atraso) * 0.9 + 0.7) * amp * 0.55 * k).toFixed(3)}px, ${(Math.sin((t - atraso) * 1.3) * amp * k).toFixed(3)}px)`;
  const toques = [{em: entra + 12, ang: 90, forca: 1.2}, {em: adesivos[0] + 9, ang: -52}, {em: adesivos[1] + 9, ang: 148}, {em: adesivos[2] + 9, ang: 48}];
  return (
    <Lanca em={entra} de={{y: 700, escala: 0.6, rot: -8}} hz={1.9} amort={0.6} style={em(x, y)}>
      <div style={{transform: flutua(0, 11)}}>
      <Bolha d={d} vazia={semBolha} toques={toques}>
        <div style={{position: 'absolute', left: 200 * k, top: 190 * k, transform: flutua(0.55, 10)}}>
          <Mascote vetor={vetor} tam={550 * k} cor={VERDE} aperto={suave(2) * 0.018} olhar={[Math.sin(f / 46) * 14, Math.cos(f / 60) * 8]} />
        </div>
        <Lanca em={adesivos[0]} de={{x: 420, y: -320, rot: 80, escala: 0.4}} hz={2.4} amort={0.55} boia={7} style={{position: 'absolute', left: 668 * k, top: 130 * k}}>{pecas?.[0] ?? <div style={{transform: 'rotate(20deg)'}}><AdesivoX tam={160 * k} /></div>}</Lanca>
        <Lanca em={adesivos[1]} de={{x: -460, y: 260, rot: -70, escala: 0.4}} hz={2.4} amort={0.55} boia={7} fase={1.4} style={{position: 'absolute', left: 76 * k, top: 590 * k}}>{pecas?.[1] ?? <div style={{transform: 'rotate(7deg)'}}><AdesivoPasta tam={208 * k} /></div>}</Lanca>
        <Lanca em={adesivos[2]} de={{x: 420, y: 340, rot: 60, escala: 0.4}} hz={2.4} amort={0.55} boia={7} fase={2.6} style={{position: 'absolute', left: 590 * k, top: 690 * k}}>{pecas?.[2] ?? <div style={{transform: 'rotate(-17deg)'}}><AdesivoTexto brand={brand} texto="SKILL.md" tam={52 * k} /></div>}</Lanca>
      </Bolha>
      </div>
    </Lanca>
  );
};

/* 1. Gancho: a própria arte do post, viva desde o quadro 0. */
const CenaGancho: React.FC<CenaProps> = (c) => {
  const {p, brand, vetor, dur, b} = c;
  const {suave} = useBatida(b);
  return (
    <Cena dur={dur} entra="seco" sai="zoom" deriva={0.018} fundo={<Fundo cor={CREME} />}>
      <div style={em(62, 100)}><Marca brand={brand} vetor={vetor} tam={112} /></div>
      <BolhaDev {...c} x={842} y={46} d={960} adesivos={[b(0.5), b(1), b(1.5)]} />
      <Tracos x={880} y={96} abre={suave(2)} /><Tracos x={1668} y={862} giro={180} abre={suave(2)} />
      <Faisca x={1786} y={150} em={-60} t={44} cor={TINTA} /><Faisca x={884} y={922} em={-40} t={44} cor={TINTA} fase={2} />
      <div style={em(58, 352)}><TituloAdesivo brand={brand} texto={p.gancho.titulo} em={-90} linhas={[-90, b(1)]} passo={b(0.5)} tam={166} cor={TINTA} enfase={FLORESTA} /></div>
      <Rabisco x={66} y={720} em={b(2.4)} largura={680} cor={VERDE} />
      <div style={em(62, 800)}><TituloAdesivo brand={brand} texto={p.gancho.apoio} em={b(3)} tam={66} peso={650} cor={TINTA} enfase={FLORESTA} passo={4} /></div>
    </Cena>
  );
};

const CartaoPost: React.FC<{brand: Brand; texto: string; largura: number}> = ({brand, texto, largura: l}) => (
  <div style={{width: l, background: '#fff', border: `4px solid ${TINTA}`, borderRadius: 30, padding: 28, fontFamily: familia(brand, 'corpo'), color: TINTA}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <span style={{width: 54, height: 54, borderRadius: 99, background: LILAS}} />
      <span style={{flex: 1, display: 'grid', gap: 9}}><span style={{width: 130, height: 12, borderRadius: 9, background: TINTA}} /><span style={{width: 84, height: 10, borderRadius: 9, background: '#cfcac2'}} /></span>
      <LogoX tam={30} cor={TINTA} />
    </div>
    <div style={{fontSize: 34, fontWeight: 600, lineHeight: 1.18, letterSpacing: '-0.03em', marginTop: 20}}>{texto}</div>
  </div>
);

/* 2. Os achados chegam mais rápido do que dá para usar. */
const CenaDor: React.FC<CenaProps> = ({p, brand, dur, b}) => {
  // Sempre fora da faixa do título (y 220 a 560), para ele nunca ser coberto.
  const alvos = [
    {x: 40, y: 640, r: -8, de: {x: -700, y: 200, rot: -50}}, {x: 1500, y: 620, r: 7, de: {x: 800, y: 100, rot: 40}},
    {x: 420, y: 690, r: 5, de: {x: -100, y: 700, rot: 40}}, {x: 1120, y: 660, r: -5, de: {x: 200, y: 700, rot: -44}},
    {x: 1600, y: 40, r: 9, de: {x: 800, y: -400, rot: 60}}, {x: -60, y: 20, r: 6, de: {x: -700, y: -300, rot: -60}},
    {x: 770, y: 650, r: -3, de: {x: 0, y: 700, rot: -30}}, {x: 230, y: 800, r: 10, de: {x: -300, y: 600, rot: -30}}, {x: 1330, y: 800, r: -10, de: {x: 400, y: 600, rot: 40}},
  ];
  return (
    <Cena dur={dur} entra="zoom" sai="baixo" fundo={<Fundo cor={AMARELO} luz="rgba(255,240,190,.75)"><Raios cor="#FBC73C" cy={0.42} giro={7} /></Fundo>}>
      {alvos.map((a, i) => {
        const item = p.itens[i % p.itens.length];
        const q = b(i < 4 ? 0.75 + i * 0.5 : 2.5 + (i - 4) * 0.25);
        return (
          <React.Fragment key={i}>
            <Lanca em={q} de={{...a.de, escala: 0.7}} fica={{rot: a.r}} hz={2.6} amort={0.66} boia={4} fase={i} style={em(a.x, a.y)}>
              {i === 2 || i === 5 ? <CartaoPost brand={brand} texto={p.dor.post} largura={390} /> : <CartaoItem brand={brand} item={item} largura={370} />}
            </Lanca>
          </React.Fragment>
        );
      })}
      <div style={em(0, 220, 1920)}><TituloAdesivo brand={brand} texto={p.dor.titulo} em={JA} linhas={[JA, b(1)]} tam={158} alinha="center" cor={TINTA} enfase={FLORESTA} caixa={[TINTA, '#fff']} /></div>
    </Cena>
  );
};

/* 3. Na hora de usar, sumiu. */
const CenaPerda: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {f, s} = useBatida(b);
  const n = Math.floor(Math.max(0, (f - b(1.4)) / ANUNCIO_FPS) * 32);
  const texto = p.perda.busca.slice(0, n);
  const nega = tranco(s(3), 6, 7) * 26;
  return (
    <Cena dur={dur} entra="cima" sai="zoom" fundo={<Fundo cor={TINTA}><Orbitas cor="#35322d" cy={0.6} /></Fundo>}>
      <div style={em(0, 170, 1920)}><TituloAdesivo brand={brand} texto={p.perda.titulo} em={JA} linhas={[JA, b(0.8)]} tam={158} alinha="center" cor="#fff" enfase={VERDE} /></div>
      <Lanca em={b(1)} de={{y: 420, escala: 0.8}} style={em(390, 650)}>
        <div style={{width: 1140, height: 146, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', gap: 28, padding: '0 48px', color: TINTA, fontFamily: familia(brand, 'corpo'), fontSize: 54, fontWeight: 550, letterSpacing: '-0.03em', transform: `translateX(${nega}px)`, whiteSpace: 'pre'}}>
          <Icone nome="busca" tam={56} peso={2.6} />
          <span>{texto}<span style={{opacity: f % 32 < 18 ? 1 : 0, color: VERDE}}>|</span></span>
        </div>
      </Lanca>
      <Lanca em={b(3)} de={{y: -70, escala: 0.4, rot: 8}} fica={{rot: -3}} hz={3.2} amort={0.5} style={em(1090, 768)}><AdesivoTexto brand={brand} texto={p.perda.vazio} tam={54} fundo="#FB1F24" cor="#fff" /></Lanca>
      <Lanca em={b(2)} de={{y: 380}} hz={2.2} style={em(180, 846)}><Mascote vetor={vetor} tam={330} cor={VERDE} olhar={[46 + Math.sin(f / 9) * 22, -34]} giro={5} /></Lanca>
    </Cena>
  );
};

/* 4. A virada: o app tem nome. */
const CenaVirada: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {s, pulso} = useBatida(b);
  const queda = mola(s(0) + 0.12, 1.9, 0.5);
  const bate = tranco(s(0.3), 2.6, 5);
  const nome = brand.nome.toLowerCase();
  return (
    <Cena dur={dur} entra="zoom" sai="cima" deriva={0.05} fundo={<Fundo cor={MENTA} luz="rgba(255,255,255,.65)" ly={42}><Raios cor="#A5F4C6" cy={0.44} giro={8} /></Fundo>}>
      <Impacto em={-3} cor={VERDE} />
      <Estouro x={960} y={330} em={b(0.45)} cores={[TINTA, '#FE6701', '#9351FB', '#FD298E']} r={420} n={16} espessura={12} />
      <div style={{...em(770, 90 + (1 - queda) * -640)}}><Mascote vetor={vetor} tam={380} cor={VERDE} aperto={bate * 0.16 + pulso * 0.02} /></div>
      <div style={{...em(0, 492, 1920), display: 'flex', justifyContent: 'center', fontFamily: familia(brand, 'corpo'), fontWeight: 800, fontSize: 268, letterSpacing: '-0.06em', lineHeight: 1, color: TINTA}}>
        {nome.split('').map((l, i) => <Lanca key={i} em={b(0.9) + i * 3} de={{y: 300, rot: i % 2 ? 24 : -24, escala: 0.5}} hz={2.8} amort={0.5}>{l}</Lanca>)}
      </div>
      <div style={em(0, 822, 1920)}><TituloAdesivo brand={brand} texto={p.virada.frase} em={b(2.4)} tam={72} peso={650} alinha="center" cor={TINTA} enfase={FLORESTA} passo={4} /></div>
      <Rabisco x={1192} y={914} em={b(3.8)} largura={300} cor={VERDE} espessura={9} />
      <Faisca x={420} y={310} em={b(1)} t={70} cor={TINTA} /><Faisca x={1530} y={250} em={b(1.4)} t={52} cor={TINTA} fase={1} /><Faisca x={1660} y={700} em={b(1.8)} t={64} cor="#fff" fase={2} />
    </Cena>
  );
};

const Tecla: React.FC<{brand: Brand; t: string; afunda: number}> = ({brand, t, afunda}) => (
  <span style={{display: 'grid', placeItems: 'center', minWidth: 124, height: 124, padding: '0 26px', borderRadius: 28, background: '#fff', border: `5px solid ${TINTA}`, boxShadow: `0 ${14 * (1 - afunda)}px 0 ${TINTA}`, transform: `translateY(${14 * afunda}px)`, fontFamily: familia(brand, 'corpo'), fontWeight: 750, fontSize: 58, color: TINTA}}>{t}</span>
);

/* 5. A demonstração: cola, toca em Guardar e o cartão nasce pronto. */
const CenaColar: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {f, s} = useBatida(b);
  const item = p.itens[0];
  const colou = f >= b(2);
  const tecla = Math.max(0, 1 - Math.abs(s(2)) / 0.13);
  const clique = Math.max(0, 1 - Math.abs(s(3.5)) / 0.1);
  const salvou = f >= b(3.5);
  const cola = 1 + tranco(s(2), 3.4, 9) * 0.05;
  return (
    <Cena dur={dur} entra="baixo" sai="esq" deriva={0.04} fundo={<Fundo cor={CREME}><Reticula cor="#C5FBDA" cantos={['sd', 'ie', 'id']} alcance={0.6} passo={30} /></Fundo>}>
      <div style={em(96, 300)}><TituloAdesivo brand={brand} texto={p.colar.titulo} em={JA} linhas={[JA, b(4.5)]} tam={216} cor={TINTA} enfase={FLORESTA} /></div>
      <Rabisco x={106} y={770} em={b(5.2)} largura={520} cor={VERDE} espessura={14} />
      <div style={em(104, 850)}><TituloAdesivo brand={brand} texto={p.colar.apoio} em={b(6)} tam={54} peso={600} cor={TINTA} enfase={FLORESTA} passo={4} /></div>
      <Lanca em={b(0.9)} de={{y: 600}} sai={b(3.65)} para={{y: 700}} hz={2.2} amort={0.6} style={em(1080, 640)}><Mascote vetor={vetor} tam={460} cor={VERDE} olhar={[18, -46]} aperto={-tranco(s(2), 3, 6) * 0.12} /></Lanca>
      <Estouro x={1380} y={600} em={b(4) + 5} cores={[TINTA, VERDE, '#FE6701', '#9351FB']} r={560} n={18} espessura={13} dur={0.5} />
      <Lanca em={b(4)} de={{y: -190, escala: 0.25, rot: 0}} fica={{rot: 2.4}} hz={2} amort={0.55} boia={5} style={{...em(1070, 372), transformOrigin: '50% 0%'}}><CartaoItem brand={brand} item={item} largura={620} /></Lanca>
      <Lanca em={b(0.6)} de={{x: 900, rot: 8}} hz={2.2} amort={0.66} style={em(800, 176)}>
        <div style={{width: 1040, height: 140, borderRadius: 99, background: '#fff', border: `5px solid ${TINTA}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 16px 0 42px', fontFamily: familia(brand, 'corpo'), fontSize: 43, letterSpacing: '-0.03em', color: colou && !salvou ? TINTA : '#78716c', transform: `scale(${cola * (1 - clique * 0.02)})`, whiteSpace: 'nowrap'}}>
          <Icone nome="link" tam={42} />
          <span style={{flex: 1, overflow: 'hidden'}}>{colou && !salvou ? <span style={{background: f < b(2.6) ? '#B9F3D3' : 'transparent', borderRadius: 8, padding: '4px 6px', marginLeft: -6}}>{p.colar.link}</span> : 'Cole um link aqui'}</span>
          <span style={{background: VERDE, color: TINTA, fontWeight: 700, fontSize: 42, borderRadius: 99, padding: '28px 40px', lineHeight: 1, transform: `scale(${1 - clique * 0.08})`}}>Guardar</span>
        </div>
      </Lanca>
      <Toque x={1722} y={250} em={b(3.5)} cor={TINTA} r={90} />
      <Lanca em={b(1.4)} de={{y: 400}} sai={b(2.9)} para={{y: 700, rot: 20}} hz={2.6} style={{...em(1180, 480), display: 'flex', gap: 22, alignItems: 'center'}}>
        <Tecla brand={brand} t="Ctrl" afunda={tecla} /><Tecla brand={brand} t="V" afunda={tecla} />
      </Lanca>
      <Lanca em={b(5.5)} de={{x: 260, escala: 0.5, rot: 10}} fica={{rot: -4}} hz={2.8} amort={0.52} boia={4} fase={2} style={em(1190, 890)}>
        <div style={{whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 16, background: VERDE, color: TINTA, borderRadius: 99, padding: '24px 40px 24px 28px', fontFamily: familia(brand, 'corpo'), fontWeight: 750, fontSize: 46, letterSpacing: '-0.03em', border: `4px solid ${TINTA}`}}><Icone nome="certo" tam={46} peso={3.4} />{p.colar.confirma}</div>
      </Lanca>
    </Cena>
  );
};

/** Tela da biblioteca no celular, recriada a partir da interface do app. */
export const TelaBiblioteca: React.FC<{brand: Brand; vetor: CenaProps['vetor']; itens: Item[]; filtros: string[]; ativo: number; desde: number}> = ({brand, vetor, itens, filtros, ativo, desde}) => {
  const lista = ativo === 0 ? itens : itens.filter((i) => i.tipo === filtros[ativo]);
  const cor = itens.find((i) => i.tipo === filtros[ativo])?.cor ?? TINTA;
  return (
    <div style={{width: 390, height: 844, background: '#fbfaf7', fontFamily: familia(brand, 'corpo'), color: '#1c1917'}}>
      <div style={{height: 54, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '0 30px 4px', fontSize: 15, fontWeight: 650}}><span>9:41</span><span style={{width: 25, height: 12, borderRadius: 4, border: '1.5px solid #1c1917', padding: 1.5}}><span style={{display: 'block', width: '80%', height: '100%', background: '#1c1917', borderRadius: 1.5}} /></span></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '14px 20px 0'}}>
        <Mascote vetor={vetor} tam={32} cor={VERDE} /><span style={{flex: 1, fontWeight: 650, fontSize: 21, letterSpacing: '-0.03em'}}>salvaeh</span>
        <span style={{width: 38, height: 38, borderRadius: 99, background: 'rgba(0,0,0,.05)', display: 'grid', placeItems: 'center'}}><Icone nome="sino" tam={18} /></span>
      </div>
      <div style={{margin: '16px 16px 0', height: 46, borderRadius: 99, background: '#fff', boxShadow: '0 0 0 1px rgba(0,0,0,.08)', display: 'flex', alignItems: 'center', gap: 8, padding: '0 5px 0 15px', fontSize: 13.5, color: '#78716c'}}>
        <Icone nome="link" tam={15} /><span style={{flex: 1}}>Cole um link ou escreva uma nota…</span><span style={{background: VERDE, color: TINTA, fontWeight: 650, borderRadius: 99, padding: '10px 14px', lineHeight: 1}}>Salvar</span>
      </div>
      <div style={{display: 'flex', gap: 7, padding: '16px 16px 0', fontSize: 14, fontWeight: 550}}>
        {filtros.map((t, i) => <span key={t} style={{borderRadius: 99, padding: '9px 14px', lineHeight: 1, background: i === ativo ? (i ? cor : '#1c1917') : 'rgba(0,0,0,.055)', color: i === ativo ? '#fff' : '#57534e'}}>{t}</span>)}
      </div>
      <div style={{display: 'flex', gap: 12, padding: 16, alignItems: 'flex-start'}}>
        {[0, 1].map((c) => <div key={c} style={{display: 'grid', gap: 12}}>
          {lista.map((it, i) => (i % 2 === c ? <Lanca key={`${ativo}-${it.titulo}`} em={desde + i * 3} de={{y: 70, escala: 0.8, rot: i % 2 ? 5 : -5}} hz={3} amort={0.68}><CartaoItem brand={brand} item={it} largura={173} contorno={false} /></Lanca> : null))}
        </div>)}
      </div>
    </div>
  );
};

/* 6. A organização acontece sozinha. */
const CenaTipos: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {f} = useBatida(b);
  const trocas = [b(0.6), b(3), b(4.75), b(6.5)];
  const ativo = trocas.filter((t) => f >= t).length - 1;
  const k = 1.36;
  const fx = [0, 126, 236, 332];
  const pilulas = p.tipos.filtros.slice(1).map((t) => ({t, cor: p.itens.find((i) => i.tipo === t)?.cor ?? VERDE}));
  return (
    <Cena dur={dur} entra="dir" sai="dir" deriva={0.04} fundo={<Fundo cor={LILAS}><Reticula cor="#CC97FB" cantos={['id', 'se']} alcance={0.6} passo={30} /></Fundo>}>
      <div style={em(96, 210)}><TituloAdesivo brand={brand} texto={p.tipos.titulo} em={JA} linhas={[JA, JA + 9, b(1)]} tam={172} cor={TINTA} enfase="#5A17B8" /></div>
      <Lanca em={JA} de={{y: 900, rot: 16}} fica={{rot: 4}} hz={1.7} amort={0.66} boia={5} style={em(1130, 70)}>
        <div style={{width: 390 * k + 36, height: 844 * k + 36, borderRadius: 86, background: '#141311', padding: 18}}>
          <div style={{position: 'relative', width: 390 * k, height: 844 * k, borderRadius: 68, overflow: 'hidden'}}>
            <div style={{width: 390, height: 844, transform: `scale(${k})`, transformOrigin: '0 0'}}><TelaBiblioteca brand={brand} vetor={vetor} itens={p.itens} filtros={p.tipos.filtros} ativo={Math.max(0, ativo)} desde={trocas[Math.max(0, ativo)]} /></div>
            <div style={{position: 'absolute', top: 14, left: '50%', marginLeft: -62, width: 124, height: 36, borderRadius: 99, background: '#000'}} />
            {[1, 2, 3].map((i) => <Toque key={i} x={(fx[i] - 14) * k} y={202 * k} em={trocas[i]} cor={TINTA} r={56} />)}
          </div>
        </div>
      </Lanca>
      {pilulas.map((q, i) => {
        const on = ativo === i + 1;
        const pop = on ? tranco((f - trocas[i + 1]) / ANUNCIO_FPS, 3, 6) * 0.09 : 0;
        return (
          <Lanca key={q.t} em={b(1.6) + i * 6} de={{x: -500, rot: -12}} fica={{rot: [-3, 2, -2][i]}} hz={2.6} boia={3} fase={i} style={em(100 + [0, 330, 150][i], 770 + [0, 14, 136][i])}>
            <div style={{transform: `scale(${1 + pop + (on ? 0.05 : 0)})`, display: 'flex', alignItems: 'center', gap: 16, background: on ? q.cor : '#fff', color: on ? '#fff' : TINTA, border: `4px solid ${TINTA}`, borderRadius: 99, padding: '22px 34px', fontFamily: familia(brand, 'corpo'), fontWeight: 750, fontSize: 48, lineHeight: 1, letterSpacing: '-0.03em'}}>
              <span style={{width: 26, height: 26, borderRadius: 99, background: on ? '#fff' : q.cor}} />{q.t}
            </div>
          </Lanca>
        );
      })}
    </Cena>
  );
};

/* 7. A pergunta que não tinha resposta na cena 3 agora tem. */
const CenaPerguntar: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {f, s} = useBatida(b);
  const item = p.itens[0];
  const n = Math.floor(Math.max(0, (f - b(0.6)) / ANUNCIO_FPS) * 38);
  const achou = f >= b(4);
  const fonte = familia(brand, 'corpo');
  return (
    <Cena dur={dur} entra="esq" sai="zoom" deriva={0.04} fundo={<Fundo cor={TINTA} luz="rgba(1,199,124,.28)" lx={72} ly={88}><Orbitas cor="#2c2a26" cx={0.72} cy={0.55} /></Fundo>}>
      <div style={em(96, 250)}><TituloAdesivo brand={brand} texto={p.perguntar.titulo} em={JA} linhas={[JA, b(4), b(4) + 9]} tam={150} cor="#fff" enfase={VERDE} /></div>
      <Lanca em={2} de={{x: 900, rot: 10}} hz={2} amort={0.68} style={em(960, 120)}>
        <div style={{width: 860, height: 840, borderRadius: 56, background: '#1d1b19', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.12)', padding: '40px 44px', fontFamily: fonte, color: '#f5f5f4', letterSpacing: '-0.025em'}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontSize: 36, fontWeight: 700}}><span style={{width: 56}} />Salve <span style={{color: VERDE, marginLeft: -6}}>AI</span><span style={{width: 14, height: 14, borderRadius: 99, background: VERDE}} /></div>
          <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 44, minHeight: 142}}>
            {n > 0 && <span style={{maxWidth: 640, background: 'rgba(255,255,255,.13)', borderRadius: 34, padding: '24px 32px', fontSize: 42, lineHeight: 1.2, fontWeight: 500}}>{p.perguntar.pergunta.slice(0, n)}</span>}
          </div>
          {f >= b(3) && !achou && <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 30, fontSize: 34, color: '#a8a29e'}}><span style={{width: 16, height: 16, borderRadius: 99, background: VERDE, transform: `scale(${1 + Math.sin(f / 4) * 0.35})`}} />Procurando nos seus salvos…</div>}
          <Lanca em={b(4)} de={{y: 80}} style={{marginTop: 26, fontSize: 46, fontWeight: 600, whiteSpace: 'nowrap'}}>{p.perguntar.resposta.split('*').map((t, i) => <span key={i} style={{color: i % 2 ? VERDE : undefined}}>{t}</span>)}</Lanca>
        </div>
      </Lanca>
      <Estouro x={1380} y={690} em={b(4.5) + 6} cores={[VERDE, '#fff', AMARELO]} r={600} n={18} espessura={12} dur={0.5} />
      <Lanca em={b(4.5)} de={{y: 420, escala: 0.6, rot: -9}} fica={{rot: -2.5}} hz={2.2} amort={0.54} boia={4} style={em(910, 560)}>
        <div style={{width: 940, background: '#fff', color: TINTA, borderRadius: 44, padding: 24, display: 'flex', alignItems: 'center', gap: 32, fontFamily: fonte, letterSpacing: '-0.03em', border: `4px solid ${VERDE}`}}>
          <div style={{width: 300, height: 210, borderRadius: 26, overflow: 'hidden', flexShrink: 0}}><CapaItem item={item} /></div>
          <div style={{flex: 1, minWidth: 0}}>
            <div style={{fontSize: 56, fontWeight: 750}}>{item.titulo}</div>
            <div style={{fontSize: 34, color: '#57534e', lineHeight: 1.2, margin: '8px 0 16px'}}>{p.perguntar.motivo}</div>
            <Etiqueta tipo={`${item.tipo} · ${item.dominio}`} cor={item.cor} tam={30} />
          </div>
          <span style={{alignSelf: 'flex-start'}}><Icone nome="seta" tam={48} peso={2.6} /></span>
        </div>
      </Lanca>
      <Lanca em={b(0.8)} de={{y: 400}} hz={2.2} style={em(104, 800)}><Mascote vetor={vetor} tam={250} cor={VERDE} olhar={achou ? [30, -10] : [40 + Math.sin(f / 8) * 24, -26]} aperto={achou ? tranco(s(4), 2.4, 3) * 0.14 : 0} giro={achou ? tranco(s(4), 1.6, 2.5) * 10 : 0} /></Lanca>
    </Cena>
  );
};

/* 8. Quatro batidas, quatro cores: o que cabe ali. */
const CenaDesfile: React.FC<CenaProps & {i: number}> = ({p, brand, vetor, dur, i}) => {
  const f = useCurrentFrame();
  const d = p.desfile[i];
  const z = mola(f / ANUNCIO_FPS + 0.05, 3.4, 0.5);
  const lado = i % 2 ? -1 : 1;
  return (
    <Cena dur={dur} entra="seco" sai="seco" deriva={0.06} fundo={<Fundo cor={d.cor}><Raios cor="rgba(255,255,255,.13)" cx={i % 2 ? 0.3 : 0.7} giro={lado * 16} /></Fundo>}>
      <div style={{...em(i % 2 ? 90 : 1130, 190), transform: `translateY(${(1 - z) * 260}px) rotate(${lado * (8 - (1 - z) * 30)}deg) scale(${0.6 + z * 0.4})`}}><Mascote vetor={vetor} tam={680} cor="#F6F6F4" rosto={TINTA} aperto={(1 - z) * 0.2} fase={i} /></div>
      <div style={{...em(0, 420, 1920), padding: '0 110px', boxSizing: 'border-box', textAlign: i % 2 ? 'right' : 'left', fontFamily: familia(brand, 'corpo'), fontWeight: 800, fontSize: 224, lineHeight: 1, letterSpacing: '-0.06em', color: '#fff', transform: `translateX(${lado * (1 - z) * -260}px)`}}>{d.texto}</div>
    </Cena>
  );
};

/* 9. Fecho: rima com o gancho e fica parado o bastante para ler. */
const CenaFecho: React.FC<CenaProps> = (c) => {
  const {p, brand, vetor, dur, b} = c;
  const {f, pulso, suave} = useBatida(b);
  const fonte = familia(brand, 'corpo');
  return (
    <Cena dur={dur} entra="zoom" sai="seco" deriva={0.012} fundo={<Fundo cor={CREME} />}>
      <div style={em(62, 100)}><Marca brand={brand} vetor={vetor} tam={112} /></div>
      <BolhaDev {...c} x={962} y={72} d={900} entra={-6} adesivos={[b(1), b(1.5), b(2)]} />
      <Tracos x={990} y={110} abre={suave(2)} /><Tracos x={1730} y={856} giro={180} abre={suave(2)} />
      <Faisca x={1826} y={130} em={b(1)} t={44} cor={TINTA} /><Faisca x={1010} y={950} em={b(1.5)} t={44} cor={TINTA} fase={2} />
      <div style={em(58, 290)}><TituloAdesivo brand={brand} texto={p.fecho.titulo} em={JA} linhas={[JA, b(1), b(1.5)]} tam={150} cor={TINTA} enfase={FLORESTA} /></div>
      <Lanca em={b(2.5)} de={{y: 260, escala: 0.6}} hz={2.4} amort={0.52} style={{...em(62, p.fecho.apoio ? 784 : 812), display: 'flex', alignItems: 'center', gap: 30}}>
        <span style={{background: VERDE, color: TINTA, border: `5px solid ${TINTA}`, borderRadius: 99, padding: p.fecho.apoio ? '32px 48px' : '36px 58px', fontFamily: fonte, fontWeight: 800, fontSize: p.fecho.apoio ? 58 : 76, lineHeight: 1, letterSpacing: '-0.04em', whiteSpace: 'nowrap', transform: `scale(${1 + (f > b(3) ? pulso * 0.025 : 0)})`}}>{p.fecho.cta}</span>
      </Lanca>
      {p.fecho.apoio && <div style={em(68, 940)}><TituloAdesivo brand={brand} texto={p.fecho.apoio} em={b(3)} tam={p.fecho.apoio.length > 24 ? 47 : 54} peso={750} passo={4} cor={TINTA} enfase={FLORESTA} /></div>}
      <Estouro x={270} y={846} em={b(2.5) + 8} cores={[TINTA, '#FE6701', '#9351FB', '#FD298E']} r={330} n={14} />
    </Cena>
  );
};

type Cenario = Record<Exclude<keyof Cenas, 'desfile'>, React.FC<CenaProps>> & {desfile: React.FC<CenaProps & {i: number}>};

/** Monta as nove cenas na batida. Cada formato traz o seu próprio cenário e o tamanho em que foi desenhado. */
export const Montagem: React.FC<{p: Props; cenario: Cenario; largura: number; altura: number}> = ({p, cenario, largura, altura}) => {
  const {width} = useVideoConfig();
  const brand = getBrand(p.marca);
  useBrandFonts(brand);
  const vetor = useMascote(p.marca);
  const b = (n: number) => Math.round((n * 60 * ANUNCIO_FPS) / p.bpm);
  const cenas: Cenas = {...CENAS, ...p.cenas};
  let t = 0;
  const seq = (nome: Exclude<keyof Cenas, 'desfile'>) => {
    const C = cenario[nome];
    const ini = t;
    t += cenas[nome];
    const m = p.marcas?.[nome];
    const bc = m ? (n: number) => b(interpolate(n, m.map((q) => q[0]), m.map((q) => q[1]))) : b;
    const dur = b(t) - b(ini);
    return <Sequence key={nome} name={nome} from={b(ini)} durationInFrames={dur}><C p={p} brand={brand} vetor={vetor} dur={dur} b={bc} /></Sequence>;
  };
  const Desfile = cenario.desfile;
  const passo = cenas.desfile / 4;
  const desfile = (ini: number) => p.desfile.map((d, i) => (
    <Sequence key={d.texto} name={d.texto} from={b(ini + i * passo)} durationInFrames={b(ini + (i + 1) * passo) - b(ini + i * passo)}><Desfile p={p} brand={brand} vetor={vetor} dur={b(passo)} b={b} i={i} /></Sequence>
  ));
  const antes = [seq('gancho'), seq('dor'), seq('perda'), seq('virada'), seq('colar'), seq('tipos'), seq('perguntar')];
  const iniDesfile = t;
  t += cenas.desfile;
  return (
    <AbsoluteFill style={{background: CREME}}>
      <div style={{width: largura, height: altura, position: 'absolute', transform: `scale(${width / largura})`, transformOrigin: '0 0'}}>
        {antes}{desfile(iniDesfile)}{seq('fecho')}
      </div>
      {p.trilha && <Trilha src={p.trilha} volume={1} fadeIn={2} fadeOut={30} />}
    </AbsoluteFill>
  );
};

export const AnuncioAdesivo: React.FC<Props> = (p) => (
  <Montagem p={p} largura={1920} altura={1080} cenario={{gancho: CenaGancho, dor: CenaDor, perda: CenaPerda, virada: CenaVirada, colar: CenaColar, tipos: CenaTipos, perguntar: CenaPerguntar, desfile: CenaDesfile, fecho: CenaFecho}} />
);
