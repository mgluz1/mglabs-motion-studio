import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {selecionar, lerCatalogo, REGRAS} from '../scripts/lib/selecionar.mjs';
import {trilha, adicionarSfx, paraWav} from '../scripts/lib/sintese.mjs';

const catalogo = lerCatalogo();

test('catálogo tem os 37 repositórios, ids únicos, categoria e modo válidos', () => {
  assert.equal(catalogo.repos.length, 37);
  assert.equal(new Set(catalogo.repos.map((r) => r.id)).size, 37);
  for (const r of catalogo.repos) {
    assert.ok(catalogo.categorias.includes(r.categoria), `${r.id}: categoria ${r.categoria}`);
    assert.ok(Object.keys(catalogo.modos).includes(r.modo), `${r.id}: modo ${r.modo}`);
    assert.match(r.url, /^https:\/\/github\.com\//);
    assert.ok(r.licenca && r.ultimoCommit && r.usoNoStudio && r.limitacoes, `${r.id}: campos obrigatórios`);
  }
});

test('todo arquivo do studio citado no catálogo existe', () => {
  const citados = new Set();
  for (const r of catalogo.repos) for (const m of r.usoNoStudio.matchAll(/\b((?:animations|components|scripts|catalog|docs|engines|templates)\/[\w./-]+\.(?:tsx?|mjs|json|md))/g)) citados.add(m[1]);
  assert.ok(citados.size > 5);
  for (const f of citados) assert.ok(fs.existsSync(f), `citado e ausente: ${f}`);
});

test('AGPL e repositórios sem licença ficam só como referência', () => {
  for (const r of catalogo.repos) {
    if (/AGPL|Sem licença|Sem arquivo/i.test(r.licenca)) assert.equal(r.modo, 'referencia', r.id);
  }
});

test('seletor escolhe o template certo para cada tipo de briefing', () => {
  const casos = {
    'comercial cinematográfico de um perfume': 'ProdutoCinematico',
    'vídeo de lançamento do meu app no celular': 'AppLaunch',
    'anúncio do app para o feed do X': 'AnuncioAdesivo',
    'demo do painel do nosso SaaS': 'SaasDemo',
    'apresentação do site do cliente, um case': 'SitePremium',
    'uma história com personagem, animação 2d': 'Narrativa2D',
    'teaser com frases e tipografia': 'KineticTeaser',
  };
  for (const [texto, esperado] of Object.entries(casos)) assert.equal(selecionar({objetivo: texto, marca: 'mglabs'}).template, esperado, texto);
});

test('seletor manda matemática para o Manim e avisa custos e licenças', () => {
  const m = selecionar({objetivo: 'explicar fração e equação', marca: 'mglabs'});
  assert.equal(m.motor, 'manim');
  assert.equal(m.template, null);
  const n = selecionar({tipo: 'promo-app', precisa: ['narracao', 'musica-licenciada'], equipe: 5});
  assert.ok(n.avisos.some((a) => /crédito pago/.test(a)));
  assert.ok(n.avisos.some((a) => /licença registrada/.test(a)));
  assert.ok(n.avisos.some((a) => /licença de empresa do Remotion/.test(a)));
  assert.ok(n.avisos.some((a) => /Sem marca/.test(a)));
  assert.ok(n.referencias.length > 0);
});

test('todo template das regras está registrado no Root', () => {
  const root = fs.readFileSync('engines/remotion/Root.tsx', 'utf8');
  for (const r of REGRAS) if (r.template) assert.ok(root.includes(`id={\`${r.template}-`) || root.includes(`id="${r.template}-horizontal"`) || root.includes(`id="${r.template}-vertical"`), r.template);
  for (const f of fs.readdirSync('templates').filter((f) => f.endsWith('.tsx'))) if (f !== 'layout.ts') assert.ok(root.includes(`templates/${f.replace('.tsx', '')}'`), f);
});

test('trilha sintetizada é determinística e gera WAV válido', () => {
  const gerar = () => { const b = trilha({estilo: 'pulso', bpm: 120, seg: 2, semente: 3}); adicionarSfx(b, [{tipo: 'whoosh', t: 0.5}, {tipo: 'impacto', t: 1}]); return paraWav(b, 2); };
  const a = gerar();
  const b = gerar();
  assert.equal(a.toString('ascii', 0, 4), 'RIFF');
  assert.equal(a.readUInt32LE(24), 44100);
  assert.equal(a.length, 44 + 2 * 44100 * 4);
  assert.ok(a.equals(b));
  assert.throws(() => adicionarSfx(trilha({seg: 1}), [{tipo: 'nao-existe', t: 0}]));
});

test('grade de batidas e aleatório com semente', async () => {
  const {b, pulso, quadrosPorBatida} = await import('../animations/beat.ts');
  const {criarAleatorio} = await import('../animations/random.ts');
  const g = {bpm: 120, fps: 30};
  assert.equal(quadrosPorBatida(g), 15);
  assert.equal(b(g, 4), 60);
  assert.ok(pulso(g, 15, 5) > 0.99 && pulso(g, 25, 5) < 0.2);
  const r1 = criarAleatorio(7); const r2 = criarAleatorio(7);
  assert.deepEqual([r1(), r1(), r1()], [r2(), r2(), r2()]);
});

test('props dos projetos versionados apontam para arquivos que existem', () => {
  for (const p of ['case-hm2', 'demo-controller', 'teste-perfume', 'teste-narrativa', 'exemplo-app']) {
    const props = JSON.parse(fs.readFileSync(path.join('projects', p, 'props.json'), 'utf8'));
    const arquivos = JSON.stringify(props).match(/"((?:cases|captures|fonts|brands)\/[^"]+)"/g) ?? [];
    for (const a of arquivos) assert.ok(fs.existsSync(path.join('assets', a.replace(/"/g, ''))), `${p}: ${a}`);
  }
});

test('repositório público: nada privado nem gerado está versionado', () => {
  let arquivos = [];
  try { arquivos = execFileSync('git', ['ls-files'], {encoding: 'utf8'}).split('\n'); } catch { return; }
  const proibidos = arquivos.filter((f) => (/^assets\/private\//.test(f) && f !== 'assets/private/README.md') || /^projects\/privado\//.test(f) || /^assets\/audio\/gerado\//.test(f) || /^renders\/.+\.(mp4|webm|gif)$/.test(f) || /MGLibz/i.test(f));
  assert.deepEqual(proibidos, []);
});
