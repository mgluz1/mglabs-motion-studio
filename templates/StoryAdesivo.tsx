import React from 'react';
import {useCurrentFrame} from 'remotion';
import {familia} from '../components/BrandFonts';
import {Cena, Lanca, mola, tranco} from '../animations/lanca';
import {Fundo, Orbitas, Raios, Reticula} from '../components/adesivo/Fundo';
import {Estouro, Faisca, Impacto, Rabisco, Toque} from '../components/adesivo/Enfeites';
import {Mascote} from '../components/adesivo/Mascote';
import {TituloAdesivo} from '../components/adesivo/Titulo';
import {AdesivoCapa, AdesivoTexto, CapaItem, CartaoItem, Etiqueta, Icone, TINTA} from '../components/adesivo/Pecas';
import {AMARELO, ANUNCIO_FPS, BolhaDev, CREME, FLORESTA, JA, LILAS, MENTA, Marca, Montagem, TelaBiblioteca, Tracos, VERDE, em, useBatida, type CenaProps, type Props} from './AnuncioAdesivo';

/**
 * AnuncioAdesivo redesenhado em pé (1080×1920), para story e Reels: mesmas cenas, mesmas props, mesma batida.
 * Área segura: texto e ação entre y 240 e y 1620; acima e abaixo ficam os botões do aplicativo, só enfeite.
 */
const L = 1080;

const tresCapas = ({p}: CenaProps, k: number) => [p.itens[2], p.itens[0], p.itens[4]].map((it, i) => (
  <div key={i} style={{transform: `translate(${[22, -34, 60][i] * k}px, ${[-40, -10, -120][i] * k}px) rotate(${[11, -8, 9][i]}deg)`}}><AdesivoCapa item={it} largura={[196, 280, 190][i] * k} /></div>
));

const Gancho: React.FC<CenaProps> = (c) => {
  const {p, brand, vetor, dur, b} = c;
  const {suave} = useBatida(b);
  return (
    <Cena dur={dur} entra="seco" sai="zoom" deriva={0.018} fundo={<Fundo cor={CREME} />}>
      <div style={em(66, 236)}><Marca brand={brand} vetor={vetor} tam={92} /></div>
      <BolhaDev {...c} semBolha x={-6} y={945} d={1127} adesivos={[b(1), b(1.5), b(2)]} pecas={tresCapas(c, 1.12)} />
      <Tracos x={74} y={1120} abre={suave(2)} /><Faisca x={965} y={1530} em={-60} t={46} cor={TINTA} />
      <div style={em(62, 366)}><TituloAdesivo brand={brand} texto={p.gancho.titulo} em={-90} linhas={[-90, -90, b(1)]} passo={b(0.4)} tam={156} cor={TINTA} enfase={FLORESTA} /></div>
      <Rabisco x={70} y={848} em={b(2.2)} largura={480} cor={VERDE} />
      <div style={em(66, 906)}><TituloAdesivo brand={brand} texto={p.gancho.apoio} em={b(3)} tam={56} peso={650} cor={TINTA} enfase={FLORESTA} passo={4} /></div>
    </Cena>
  );
};

const Dor: React.FC<CenaProps> = ({p, brand, dur, b}) => {
  // Tudo abaixo do título (que termina em y 690): ele nunca é coberto.
  const alvos = [
    {x: 40, y: 790, r: -7, i: 1}, {x: 690, y: 770, r: 6, i: 2}, {x: 350, y: 740, r: 3, i: 3}, {x: 370, y: 1010, r: -4, i: 4},
    {x: -40, y: 1290, r: 6, i: 0}, {x: 740, y: 1270, r: -8, i: 6}, {x: 300, y: 1400, r: 8, i: 5}, {x: 20, y: 1520, r: -9, i: 8}, {x: 620, y: 1540, r: 5, i: 7},
  ];
  return (
    <Cena dur={dur} entra="zoom" sai="baixo" fundo={<Fundo cor={AMARELO} luz="rgba(255,240,190,.75)"><Raios cor="#FBC73C" cy={0.26} giro={7} /></Fundo>}>
      {alvos.map((a, n) => (
        <Lanca key={n} em={b(n < 4 ? 0.75 + n * 0.5 : 2.5 + (n - 4) * 0.25)} de={{x: a.x < 200 ? -700 : a.x > 600 ? 700 : 0, y: 900, rot: n % 2 ? 44 : -44, escala: 0.7}} fica={{rot: a.r}} hz={2.6} amort={0.66} boia={4} fase={n} style={em(a.x, a.y)}>
          <CartaoItem brand={brand} item={p.itens[a.i]} largura={352} />
        </Lanca>
      ))}
      <div style={em(0, 262, L)}><TituloAdesivo brand={brand} texto={p.dor.titulo} em={JA} linhas={[JA, b(1), b(2)]} tam={134} alinha="center" cor={TINTA} enfase={FLORESTA} /></div>
    </Cena>
  );
};

const Perda: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {f, s} = useBatida(b);
  const n = Math.floor(Math.max(0, (f - b(1.4)) / ANUNCIO_FPS) * 32);
  return (
    <Cena dur={dur} entra="cima" sai="zoom" fundo={<Fundo cor={TINTA}><Orbitas cor="#35322d" cy={0.56} /></Fundo>}>
      <div style={em(0, 330, L)}><TituloAdesivo brand={brand} texto={p.perda.titulo} em={JA} linhas={[JA, JA + 10, b(0.8)]} tam={176} alinha="center" cor="#fff" enfase={VERDE} /></div>
      <Lanca em={b(1)} de={{y: 420, escala: 0.8}} style={em(60, 990)}>
        <div style={{width: 960, height: 146, borderRadius: 99, background: '#fff', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 26, padding: '0 46px', color: TINTA, fontFamily: familia(brand, 'corpo'), fontSize: 56, fontWeight: 550, letterSpacing: '-0.03em', transform: `translateX(${tranco(s(3), 6, 7) * 26}px)`, whiteSpace: 'pre'}}>
          <Icone nome="busca" tam={56} peso={2.6} /><span>{p.perda.busca.slice(0, n)}<span style={{opacity: f % 32 < 18 ? 1 : 0, color: VERDE}}>|</span></span>
        </div>
      </Lanca>
      <Lanca em={b(2)} de={{y: 700}} hz={2.2} style={em(120, 1330)}><Mascote vetor={vetor} tam={620} cor={VERDE} olhar={[40 + Math.sin(f / 9) * 22, -44]} giro={5} /></Lanca>
      <Lanca em={b(3)} de={{y: -70, escala: 0.4, rot: 8}} fica={{rot: -3}} hz={3.2} amort={0.5} style={em(440, 1112)}><AdesivoTexto brand={brand} texto={p.perda.vazio} tam={64} fundo="#FB1F24" cor="#fff" /></Lanca>
    </Cena>
  );
};

const Virada: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {s, pulso} = useBatida(b);
  const queda = mola(s(0) + 0.12, 1.9, 0.5);
  return (
    <Cena dur={dur} entra="zoom" sai="cima" deriva={0.05} fundo={<Fundo cor={MENTA} luz="rgba(255,255,255,.65)" ly={36}><Raios cor="#A5F4C6" cy={0.36} giro={8} /></Fundo>}>
      <Impacto em={-3} cor={VERDE} />
      <Estouro x={540} y={690} em={b(0.45)} cores={[TINTA, '#FE6701', '#9351FB', '#FD298E']} r={470} n={18} espessura={13} />
      <div style={em(265, 400 - (1 - queda) * 1000)}><Mascote vetor={vetor} tam={550} cor={VERDE} aperto={tranco(s(0.3), 2.6, 5) * 0.16 + pulso * 0.02} /></div>
      <div style={{...em(0, 985, L), display: 'flex', justifyContent: 'center', fontFamily: familia(brand, 'corpo'), fontWeight: 800, fontSize: 262, letterSpacing: '-0.06em', lineHeight: 1, color: TINTA}}>
        {brand.nome.toLowerCase().split('').map((l, i) => <Lanca key={i} em={b(0.9) + i * 3} de={{y: 300, rot: i % 2 ? 24 : -24, escala: 0.5}} hz={2.8} amort={0.5}>{l}</Lanca>)}
      </div>
      <div style={em(0, 1320, L)}><TituloAdesivo brand={brand} texto={p.virada.frase} em={b(2.4)} tam={86} peso={650} alinha="center" cor={TINTA} enfase={FLORESTA} passo={4} /></div>
      <Rabisco x={330} y={1512} em={b(3.8)} largura={420} cor={VERDE} espessura={11} />
      <Faisca x={130} y={520} em={b(1)} t={76} cor={TINTA} /><Faisca x={920} y={440} em={b(1.4)} t={58} cor={TINTA} fase={1} /><Faisca x={940} y={860} em={b(1.8)} t={66} cor="#fff" fase={2} />
    </Cena>
  );
};

/** No celular não tem Ctrl+V: o gesto é tocar em "Colar" e depois no botão. */
const Colar: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {f, s} = useBatida(b);
  const fonte = familia(brand, 'corpo');
  const colou = f >= b(2);
  const salvou = f >= b(3.5);
  const clique = Math.max(0, 1 - Math.abs(s(3.5)) / 0.1);
  const [cole, pronto] = p.colar.titulo.split(' ');
  return (
    <Cena dur={dur} entra="baixo" sai="esq" deriva={0.03} fundo={<Fundo cor={CREME}><Reticula cor="#C5FBDA" cantos={['sd', 'ie', 'id']} alcance={0.6} passo={30} /></Fundo>}>
      <div style={{...em(0, 290, L), display: 'flex', justifyContent: 'center', gap: 36, alignItems: 'baseline'}}>
        <TituloAdesivo brand={brand} texto={cole} em={JA} tam={152} cor={TINTA} enfase={FLORESTA} />
        <TituloAdesivo brand={brand} texto={pronto} em={b(4.5)} tam={152} cor={TINTA} enfase={FLORESTA} />
      </div>
      <Rabisco x={500} y={462} em={b(5.2)} largura={440} cor={VERDE} espessura={13} />
      <Lanca em={b(0.9)} de={{y: 700}} sai={b(3.65)} para={{y: 900}} hz={2.2} amort={0.6} style={em(255, 870)}><Mascote vetor={vetor} tam={570} cor={VERDE} olhar={[10, -50]} aperto={-tranco(s(2), 3, 6) * 0.12} /></Lanca>
      <Estouro x={540} y={1060} em={b(4) + 5} cores={[TINTA, VERDE, '#FE6701', '#9351FB']} r={600} n={18} espessura={13} dur={0.5} />
      <Lanca em={b(4)} de={{y: -190, escala: 0.25}} fica={{rot: 2.2}} hz={2} amort={0.55} boia={5} style={{...em(225, 768), transformOrigin: '50% 0%'}}><CartaoItem brand={brand} item={p.itens[0]} largura={630} /></Lanca>
      <Lanca em={b(0.6)} de={{x: 1100, rot: 8}} hz={2.2} amort={0.66} style={em(50, 556)}>
        <div style={{width: 980, height: 148, boxSizing: 'border-box', borderRadius: 99, background: '#fff', border: `5px solid ${TINTA}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 16px 0 40px', fontFamily: fonte, fontSize: 45, letterSpacing: '-0.03em', color: colou && !salvou ? TINTA : '#78716c', transform: `scale(${(1 + tranco(s(2), 3.4, 9) * 0.05) * (1 - clique * 0.02)})`, whiteSpace: 'nowrap'}}>
          <Icone nome="link" tam={42} />
          <span style={{flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', background: colou && !salvou && f < b(2.6) ? '#B9F3D3' : undefined, borderRadius: 8}}>{colou && !salvou ? p.colar.link : 'Cole um link aqui'}</span>
          <span style={{background: VERDE, color: TINTA, fontWeight: 700, fontSize: 44, borderRadius: 99, padding: '30px 40px', lineHeight: 1, transform: `scale(${1 - clique * 0.08})`}}>Guardar</span>
        </div>
      </Lanca>
      <Lanca em={b(1.4)} de={{y: -60, escala: 0.3}} sai={b(2.3)} para={{y: 60, escala: 0.5}} hz={3} amort={0.55} style={{...em(150, 722), transformOrigin: '40% 0%'}}>
        <div style={{position: 'relative', background: TINTA, color: '#fff', borderRadius: 26, padding: '28px 50px', fontFamily: fonte, fontWeight: 700, fontSize: 54, lineHeight: 1, letterSpacing: '-0.03em', transform: `scale(${1 - Math.max(0, 1 - Math.abs(s(2)) / 0.1) * 0.1})`}}>
          <span style={{position: 'absolute', top: -14, left: 70, width: 34, height: 34, background: TINTA, transform: 'rotate(45deg)', borderRadius: 6}} /><span style={{position: 'relative'}}>Colar</span>
        </div>
      </Lanca>
      <Toque x={262} y={778} em={b(2)} cor={TINTA} r={100} /><Toque x={900} y={630} em={b(3.5)} cor={TINTA} r={100} />
      <Lanca em={b(5.5)} de={{x: 260, escala: 0.5, rot: 10}} fica={{rot: -4}} hz={2.8} amort={0.52} boia={4} fase={2} style={em(300, 1386)}>
        <div style={{whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 16, background: VERDE, color: TINTA, borderRadius: 99, padding: '26px 44px 26px 30px', fontFamily: fonte, fontWeight: 750, fontSize: 52, letterSpacing: '-0.03em', border: `4px solid ${TINTA}`}}><Icone nome="certo" tam={50} peso={3.4} />{p.colar.confirma}</div>
      </Lanca>
      <div style={em(0, 1562, L)}><TituloAdesivo brand={brand} texto={p.colar.apoio} em={b(6)} tam={62} peso={650} alinha="center" cor={TINTA} enfase={FLORESTA} passo={4} /></div>
    </Cena>
  );
};

const Tipos: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {f} = useBatida(b);
  const trocas = [b(0.6), b(3), b(4.75), b(6.5)];
  const ativo = Math.max(0, trocas.filter((t) => f >= t).length - 1);
  const k = 1.72;
  const fx = [0, 125, 211, 288];
  const pilulas = p.tipos.filtros.slice(1).map((t) => ({t, cor: p.itens.find((i) => i.tipo === t)?.cor ?? VERDE}));
  return (
    <Cena dur={dur} entra="dir" sai="dir" deriva={0.03} fundo={<Fundo cor={LILAS}><Reticula cor="#CC97FB" cantos={['id', 'se']} alcance={0.6} passo={30} /></Fundo>}>
      <div style={em(0, 246, L)}><TituloAdesivo brand={brand} texto={p.tipos.titulo} em={JA} linhas={[JA, b(1)]} tam={112} alinha="center" cor={TINTA} enfase="#5A17B8" /></div>
      <div style={{...em(0, 520, L), display: 'flex', justifyContent: 'center', gap: 22}}>
        {pilulas.map((q, i) => {
          const on = ativo === i + 1;
          const pop = on ? tranco((f - trocas[i + 1]) / ANUNCIO_FPS, 3, 6) * 0.09 : 0;
          return (
            <Lanca key={q.t} em={b(1.6) + i * 6} de={{y: -300, rot: -12}} fica={{rot: [-3, 2, -2][i]}} hz={2.6} boia={3} fase={i}>
              <div style={{transform: `scale(${1 + pop + (on ? 0.06 : 0)})`, display: 'flex', alignItems: 'center', gap: 14, background: on ? q.cor : '#fff', color: on ? '#fff' : TINTA, border: `4px solid ${TINTA}`, borderRadius: 99, padding: '22px 32px', fontFamily: familia(brand, 'corpo'), fontWeight: 750, fontSize: 50, lineHeight: 1, letterSpacing: '-0.03em'}}>
                <span style={{width: 24, height: 24, borderRadius: 99, background: on ? '#fff' : q.cor}} />{q.t}
              </div>
            </Lanca>
          );
        })}
      </div>
      <Lanca em={JA} de={{y: 1300, rot: 10}} fica={{rot: 1.5}} hz={1.7} amort={0.66} boia={5} style={em(186, 672)}>
        <div style={{width: 390 * k + 36, height: 844 * k + 36, boxSizing: 'border-box', borderRadius: 104, background: '#141311', padding: 18}}>
          <div style={{position: 'relative', width: 390 * k, height: 844 * k, borderRadius: 86, overflow: 'hidden'}}>
            <div style={{width: 390, height: 844, transform: `scale(${k})`, transformOrigin: '0 0'}}><TelaBiblioteca brand={brand} vetor={vetor} itens={p.itens} filtros={p.tipos.filtros} ativo={ativo} desde={trocas[ativo]} /></div>
            <div style={{position: 'absolute', top: 17, left: '50%', marginLeft: -78, width: 156, height: 45, borderRadius: 99, background: '#000'}} />
            {[1, 2, 3].map((i) => <Toque key={i} x={fx[i] * k} y={200 * k} em={trocas[i]} cor={TINTA} r={70} />)}
          </div>
        </div>
      </Lanca>
    </Cena>
  );
};

const Perguntar: React.FC<CenaProps> = ({p, brand, vetor, dur, b}) => {
  const {f, s} = useBatida(b);
  const item = p.itens[0];
  const n = Math.floor(Math.max(0, (f - b(0.6)) / ANUNCIO_FPS) * 38);
  const achou = f >= b(4);
  const fonte = familia(brand, 'corpo');
  return (
    <Cena dur={dur} entra="esq" sai="zoom" deriva={0.03} fundo={<Fundo cor={TINTA} luz="rgba(1,199,124,.28)" lx={50} ly={92}><Orbitas cor="#2c2a26" cy={0.55} /></Fundo>}>
      <div style={em(0, 256, L)}><TituloAdesivo brand={brand} texto={p.perguntar.titulo} em={JA} linhas={[JA, b(4)]} tam={124} alinha="center" cor="#fff" enfase={VERDE} /></div>
      <Lanca em={b(0.8)} de={{y: 700}} hz={2.2} style={em(330, 1420)}><Mascote vetor={vetor} tam={420} cor={VERDE} olhar={achou ? [0, -30] : [Math.sin(f / 8) * 30, -46]} aperto={achou ? tranco(s(4), 2.4, 3) * 0.14 : 0} giro={achou ? tranco(s(4), 1.6, 2.5) * 10 : 0} /></Lanca>
      <Lanca em={2} de={{x: 1100, rot: 10}} hz={2} amort={0.68} style={em(60, 580)}>
        <div style={{width: 960, height: 800, boxSizing: 'border-box', borderRadius: 60, background: '#1d1b19', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.12)', padding: '42px 46px', fontFamily: fonte, color: '#f5f5f4', letterSpacing: '-0.025em'}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontSize: 42, fontWeight: 700}}>Salve <span style={{color: VERDE, marginLeft: -6}}>AI</span><span style={{width: 15, height: 15, borderRadius: 99, background: VERDE}} /></div>
          <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 40, minHeight: 176}}>
            {n > 0 && <span style={{maxWidth: 700, background: 'rgba(255,255,255,.13)', borderRadius: 40, padding: '28px 36px', fontSize: 50, lineHeight: 1.18, fontWeight: 500}}>{p.perguntar.pergunta.slice(0, n)}</span>}
          </div>
          {f >= b(3) && !achou && <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 34, fontSize: 42, color: '#a8a29e'}}><span style={{width: 18, height: 18, borderRadius: 99, background: VERDE, transform: `scale(${1 + Math.sin(f / 4) * 0.35})`}} />Procurando nos seus salvos…</div>}
          <Lanca em={b(4)} de={{y: 80}} style={{marginTop: 34, fontSize: 51, fontWeight: 600, whiteSpace: 'nowrap'}}>{p.perguntar.resposta.split('*').map((t, i) => <span key={i} style={{color: i % 2 ? VERDE : undefined}}>{t}</span>)}</Lanca>
        </div>
      </Lanca>
      <Estouro x={540} y={1180} em={b(4.5) + 6} cores={[VERDE, '#fff', AMARELO]} r={640} n={18} espessura={12} dur={0.5} />
      <Lanca em={b(4.5)} de={{y: 420, escala: 0.6, rot: -9}} fica={{rot: -2.2}} hz={2.2} amort={0.54} boia={4} style={em(30, 1035)}>
        <div style={{width: 1020, boxSizing: 'border-box', background: '#fff', color: TINTA, borderRadius: 48, padding: 24, display: 'flex', alignItems: 'center', gap: 32, fontFamily: fonte, letterSpacing: '-0.03em', border: `5px solid ${VERDE}`}}>
          <div style={{width: 340, height: 262, borderRadius: 30, overflow: 'hidden', flexShrink: 0}}><CapaItem item={item} /></div>
          <div style={{flex: 1, minWidth: 0}}>
            <div style={{fontSize: 62, lineHeight: 1.04, fontWeight: 750}}>{item.titulo}</div>
            <div style={{fontSize: 40, color: '#57534e', lineHeight: 1.2, margin: '10px 0 16px'}}>{p.perguntar.motivo}</div>
            <Etiqueta tipo={item.tipo} cor={item.cor} tam={36} />
          </div>
          <span style={{alignSelf: 'flex-start'}}><Icone nome="seta" tam={50} peso={2.6} /></span>
        </div>
      </Lanca>
    </Cena>
  );
};

/** Uma categoria por vez: palavra em cima, capas em leque e o mascote segurando tudo embaixo. */
const Desfile: React.FC<CenaProps & {i: number}> = ({p, brand, vetor, dur, i}) => {
  const f = useCurrentFrame();
  const d = p.desfile[i];
  const z = mola(f / ANUNCIO_FPS + 0.05, 3.4, 0.5);
  const lado = i % 2 ? -1 : 1;
  const capas = p.itens.filter((it) => it.tipo === d.tipo).slice(0, 3);
  // Mesma altura para todas: foto deitada e pôster em pé convivem no leque.
  const larg = (a = 1.78) => Math.min(520, 560 * a);
  return (
    <Cena dur={dur} entra="seco" sai="seco" deriva={0.06} fundo={<Fundo cor={d.cor}><Raios cor="rgba(255,255,255,.13)" cy={0.55} giro={lado * 16} /></Fundo>}>
      <div style={{...em(0, 300, L), textAlign: 'center', fontFamily: familia(brand, 'corpo'), fontWeight: 800, fontSize: 212, lineHeight: 1, letterSpacing: '-0.06em', color: '#fff', transform: `translateX(${lado * (1 - z) * -260}px)`}}>{d.texto}</div>
      {[1, 2, 0].map((n, ordem) => {
        const it = capas[n];
        if (!it) return null;
        const w = larg(it.aspecto);
        const cx = 540 + [0, -290, 290][n];
        const cy = 960 + [0, 50, 50][n];
        return <Lanca key={n} em={-4 + ordem * 2} de={{y: 700, rot: lado * 30, escala: 0.6}} fica={{rot: [lado * 2, -11, 11][n]}} hz={3} amort={0.6} style={em(cx - w / 2, cy - w / (it.aspecto ?? 1.78) / 2)}><AdesivoCapa item={it} largura={w} /></Lanca>;
      })}
      <div style={{...em(230, 1330), transform: `translateY(${(1 - z) * 360}px) rotate(${lado * 5}deg)`}}><Mascote vetor={vetor} tam={620} cor="#F6F6F4" rosto={TINTA} aperto={(1 - z) * 0.2} olhar={[0, -40]} fase={i} /></div>
    </Cena>
  );
};

const Fecho: React.FC<CenaProps> = (c) => {
  const {p, brand, vetor, dur, b} = c;
  const {f, pulso, suave} = useBatida(b);
  return (
    <Cena dur={dur} entra="zoom" sai="seco" deriva={0.012} fundo={<Fundo cor={CREME} />}>
      <div style={em(66, 236)}><Marca brand={brand} vetor={vetor} tam={92} /></div>
      <BolhaDev {...c} semBolha x={-6} y={1050} d={1127} entra={-6} adesivos={[b(1), b(1.5), b(2)]} pecas={tresCapas(c, 1.12)} />
      <Faisca x={965} y={1610} em={b(1)} t={46} cor={TINTA} /><Tracos x={90} y={1300} abre={suave(2)} />
      <div style={em(62, 358)}><TituloAdesivo brand={brand} texto={p.fecho.titulo} em={JA} linhas={[JA, b(1), b(1.5)]} tam={164} cor={TINTA} enfase={FLORESTA} /></div>
      <Estouro x={270} y={960} em={b(2.5) + 8} cores={[TINTA, '#FE6701', '#9351FB', '#FD298E']} r={360} n={14} />
      <Lanca em={b(2.5)} de={{y: 260, escala: 0.6}} hz={2.4} amort={0.52} style={em(66, 890)}>
        <span style={{display: 'inline-block', background: VERDE, color: TINTA, border: `5px solid ${TINTA}`, borderRadius: 99, padding: '30px 52px 34px', fontFamily: familia(brand, 'corpo'), fontWeight: 800, fontSize: 72, lineHeight: 1, letterSpacing: '-0.04em', whiteSpace: 'nowrap', transform: `scale(${1 + (f > b(3) ? pulso * 0.025 : 0)})`}}>{p.fecho.cta}</span>
      </Lanca>
      {p.fecho.apoio && <div style={em(70, 1058)}><TituloAdesivo brand={brand} texto={p.fecho.apoio} em={b(3)} tam={64} peso={750} passo={4} cor={TINTA} enfase={FLORESTA} /></div>}
    </Cena>
  );
};

export const StoryAdesivo: React.FC<Props> = (p) => (
  <Montagem p={p} largura={L} altura={1920} cenario={{gancho: Gancho, dor: Dor, perda: Perda, virada: Virada, colar: Colar, tipos: Tipos, perguntar: Perguntar, desfile: Desfile, fecho: Fecho}} />
);
