/**
 * Seletor automático de ferramentas: briefing → plano de produção.
 * Regras explícitas (fáceis de revisar) + o catálogo dos 37 repositórios para as referências.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const lerCatalogo = () => JSON.parse(fs.readFileSync(path.join(RAIZ, 'catalog/repertorio.json'), 'utf8'));

/** Cada tipo de vídeo → motor, template e componentes. Ordem importa: a primeira regra que casar vence. */
export const REGRAS = [
  {tipo: 'tour-site', palavras: ['tour pelo site', 'tour do site', 'tour de site', 'passeio pelo site'], motor: 'remotion', template: 'TourSite',
   componentes: ['adesivo.Mascote', 'lanca.Lanca', 'audio.Trilha']},
  {tipo: 'anuncio-app-story', palavras: ['anúncio para story', 'story do app', 'anúncio em pé'], motor: 'remotion', template: 'StoryAdesivo',
   componentes: ['adesivo.Mascote', 'adesivo.Titulo', 'adesivo.Pecas', 'adesivo.Fundo', 'adesivo.Enfeites', 'lanca.Cena', 'lanca.Lanca', 'audio.Trilha']},
  {tipo: 'anuncio-app', palavras: ['anúncio para o x', 'anúncio do app', 'twitter', 'adesivo', 'feed do x'], motor: 'remotion', template: 'AnuncioAdesivo',
   componentes: ['adesivo.Mascote', 'adesivo.Titulo', 'adesivo.Pecas', 'adesivo.Fundo', 'adesivo.Enfeites', 'lanca.Cena', 'lanca.Lanca', 'audio.Trilha']},
  {tipo: 'promo-app', palavras: ['app', 'aplicativo', 'lançamento', 'launch', 'celular', 'mobile'], motor: 'remotion', template: 'AppLaunch',
   componentes: ['DeviceFrame.Phone', 'text.SplitChars', 'beat', 'transitions', 'Particulas', 'LogoReveal', 'audio.Trilha']},
  {tipo: 'promo-site', palavras: ['site', 'landing', 'página', 'website', 'portfólio', 'case'], motor: 'remotion', template: 'SitePremium',
   componentes: ['DeviceFrame.Laptop', 'DeviceFrame.Phone', 'ScrollShot', 'camera.Parallax', 'text.Marker', 'audio.Trilha']},
  {tipo: 'saas-demo', palavras: ['saas', 'dashboard', 'painel', 'demo', 'funcionalidade', 'feature', 'sistema'], motor: 'remotion', template: 'SaasDemo',
   componentes: ['DeviceFrame.BrowserWindow', 'Cursor', 'ui.Toast', 'ui.Kpi', 'ui.Grafico', 'ui.Spotlight', 'camera3d', 'audio.Trilha']},
  {tipo: 'produto-fisico', palavras: ['perfume', 'produto', 'garrafa', 'tênis', 'relógio', 'comercial', 'cinematográfico'], motor: 'remotion+three', template: 'ProdutoCinematico',
   componentes: ['three.Frasco', 'ProductStage', 'Particulas', 'transitions.LightSweep', 'text.SplitChars', 'audio.Trilha']},
  {tipo: '2d-narrativa', palavras: ['história', 'narrativa', 'personagem', 'animação 2d', 'conto', 'vida em rascunho', 'explainer'], motor: 'remotion', template: 'Narrativa2D',
   componentes: ['Personagem', 'tremor.Tremor', 'Captions', 'sequencer', 'audio.Trilha']},
  {tipo: 'matematica', palavras: ['matemática', 'equação', 'fração', 'algoritmo', 'gráfico de função'], motor: 'manim', template: null,
   componentes: ['engines/manim']},
  {tipo: 'edicao-gravacao', palavras: ['gravação', 'footage', 'cortar', 'silêncio', 'vlog', 'entrevista'], motor: 'hyperframes', template: null,
   componentes: ['engines/hyperframes']},
  {tipo: 'logo', palavras: ['logo', 'logotipo', 'vinheta', 'abertura'], motor: 'remotion', template: 'LogoReveal',
   componentes: ['LogoReveal', 'Particulas', 'audio.Sfx']},
  {tipo: 'kinetic', palavras: ['frases', 'tipografia', 'teaser', 'manifesto', 'citação'], motor: 'remotion', template: 'KineticTeaser',
   componentes: ['KineticTitle', 'text.SplitChars', 'beat']},
  {tipo: 'episodio-vida', palavras: ['episódio', 'canal vida'], motor: 'vida-em-rascunho', template: null,
   componentes: ['engines/vida-em-rascunho']},
];

const normalizar = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const detectarTipo = (briefing) => {
  if (briefing.tipo) return briefing.tipo;
  const texto = normalizar([briefing.objetivo, briefing.ideia, briefing.roteiro].join(' '));
  let melhor = null;
  let pontos = 0;
  for (const r of REGRAS) {
    const p = r.palavras.filter((w) => texto.includes(normalizar(w))).length;
    if (p > pontos) { melhor = r.tipo; pontos = p; }
  }
  return melhor ?? 'kinetic';
};

/** Briefing → plano. Não instala nada, não chama API: só decide e avisa. */
export const selecionar = (briefing, catalogo = lerCatalogo()) => {
  const tipo = detectarTipo(briefing);
  const regra = REGRAS.find((r) => r.tipo === tipo);
  if (!regra) throw new Error(`Tipo desconhecido: ${tipo}`);
  const precisa = new Set([tipo, ...(briefing.precisa ?? [])]);
  const entradas = briefing.entradas ?? {};
  const avisos = [];
  const etapas = ['briefing'];

  if (entradas.url || entradas.repo) etapas.push('captura');
  etapas.push('direcao', 'roteiro', 'storyboard', 'selecao', 'implementacao', 'previa', 'render', 'revisao', 'exportacao');

  if (!briefing.marca) avisos.push('Sem marca: crie brands/<marca>.json antes do render (cores e fontes da fonte real).');
  if (entradas.url && !entradas.repo) avisos.push('Captura de URL depende de acesso de rede ao site; com o repositório em mãos, sirva-o localmente.');
  if (entradas.videoReferencia) avisos.push('Vídeo de referência serve para ritmo e enquadramento; não copie identidade visual nem trechos.');
  if (precisa.has('narracao')) avisos.push('Narração com voz sintética usa crédito pago: só com autorização explícita.');
  if (precisa.has('musica-licenciada')) avisos.push('Música de terceiros só com licença registrada em projects/<p>/licencas.md. Padrão: trilha sintetizada (scripts/som.mjs).');
  if (regra.motor.includes('three')) avisos.push('3D no render headless: use --gl=angle (ou swangle se não houver GPU).');
  if (regra.motor === 'manim') avisos.push('Manim exige Python, Cairo e LaTeX: instalar só neste projeto (engines/manim/README.md).');
  if (regra.motor === 'hyperframes') avisos.push('HyperFrames instala-se sob demanda; componentes do Remotion não rodam lá sem adaptação.');
  const funcionarios = Number(briefing.equipe ?? 1);
  if (regra.motor.startsWith('remotion') && funcionarios > 3) avisos.push('Empresa com mais de 3 pessoas precisa da licença de empresa do Remotion; considere HyperFrames.');

  const referencias = catalogo.repos
    .filter((r) => r.capacidades.some((c) => precisa.has(c)))
    .map((r) => ({id: r.id, categoria: r.categoria, modo: r.modo, uso: r.usoNoStudio}));

  const formatos = briefing.formatos?.length ? briefing.formatos : ['vertical'];
  return {
    tipo,
    motor: regra.motor,
    template: regra.template,
    composicoes: regra.template ? formatos.map((f) => `${regra.template}-${f}`) : [],
    componentes: regra.componentes,
    etapas,
    referencias,
    avisos,
  };
};
