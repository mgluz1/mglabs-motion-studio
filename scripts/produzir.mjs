#!/usr/bin/env node
/**
 * Fluxo completo de produção a partir de um briefing:
 *   briefing → seleção de ferramentas → captura → roteiro (props) → storyboard → trilha → render → revisão → exportação
 * Portões de aprovação (roteiro, storyboard) param o fluxo até o briefing marcar "aprovado".
 *
 * Uso: node scripts/produzir.mjs projects/<p> [projects/<q> ...] [--ate storyboard] [--sem-portoes] [--formatos vertical]
 */
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {selecionar} from './lib/selecionar.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const flag = (n) => args.includes(n);
const pastas = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--') && !['--sem-portoes'].includes(args[i - 1])));
if (!pastas.length) { console.error('Uso: node scripts/produzir.mjs projects/<p> [...] [--ate etapa] [--sem-portoes]'); process.exit(1); }
const ETAPAS = ['selecao', 'captura', 'roteiro', 'storyboard', 'trilha', 'render', 'revisao', 'exportacao'];
const ate = opt('--ate', 'exportacao');
if (!ETAPAS.includes(ate)) { console.error(`--ate deve ser uma de: ${ETAPAS.join(', ')}`); process.exit(1); }
const passou = (e) => ETAPAS.indexOf(e) > ETAPAS.indexOf(ate);
const node = (script, a, captura = false) => execFileSync('node', [script, ...a], {stdio: captura ? ['ignore', 'pipe', 'inherit'] : 'inherit'})?.toString();

const relatorio = [];
for (const pasta of pastas) {
  const arq = path.join(pasta, 'briefing.json');
  if (!fs.existsSync(arq)) { console.error(`Sem briefing: ${arq}`); process.exitCode = 1; continue; }
  const br = JSON.parse(fs.readFileSync(arq, 'utf8'));
  const nome = br.projeto ?? path.basename(pasta);
  const r = {projeto: nome, etapa: 'selecao', renders: [], avisos: []};
  relatorio.push(r);
  const log = (m) => console.log(`[${nome}] ${m}`);

  // 1. Seleção de ferramentas
  const plano = selecionar(br);
  const template = br.template ?? plano.template;
  fs.writeFileSync(path.join(pasta, 'plano.json'), JSON.stringify({...plano, template}, null, 2));
  r.avisos.push(...plano.avisos);
  log(`tipo ${plano.tipo} → motor ${plano.motor}, template ${template ?? '(motor externo)'}`);
  if (!template) { r.etapa = 'motor-externo'; log(`siga engines/${plano.motor}/README.md`); continue; }
  if (passou('selecao')) continue;

  // 2. Captura (URL ou repositório servido localmente)
  r.etapa = 'captura';
  const cap = br.entradas?.url;
  const slug = br.entradas?.slug ?? nome;
  if (cap && !fs.existsSync(path.join('assets/captures', slug, 'captura.json'))) {
    try { node('capture/capture.mjs', [cap, slug]); } catch { r.avisos.push(`Captura de ${cap} falhou; use capturas existentes ou sirva o repositório localmente.`); }
  }
  if (passou('captura')) continue;

  // 3. Roteiro = props do template. Portão: o texto precisa estar aprovado.
  r.etapa = 'roteiro';
  const propsArq = path.join(pasta, br.props ?? 'props.json');
  if (!fs.existsSync(propsArq)) { r.avisos.push(`Escreva ${propsArq} (roteiro e textos reais; o que faltar vira [CONFIRMAR]).`); continue; }
  const textoProps = fs.readFileSync(propsArq, 'utf8');
  if (textoProps.includes('[CONFIRMAR]')) r.avisos.push('Há textos [CONFIRMAR] no roteiro: confirme antes de publicar.');
  if (!flag('--sem-portoes') && !br.aprovado?.roteiro) { log(`portão: aprove o roteiro em ${propsArq} e marque aprovado.roteiro`); r.etapa = 'aguardando-roteiro'; continue; }
  if (passou('roteiro')) continue;

  const formatos = (opt('--formatos', null) ?? (br.formatos ?? ['vertical']).join(',')).split(',');

  // 4. Storyboard em stills. Portão: o look e a sequência precisam estar aprovados.
  r.etapa = 'storyboard';
  if (!br.aprovado?.storyboard || ate === 'storyboard') {
    const out = node('scripts/storyboard.mjs', [`${template}-${formatos[0]}`, propsArq, '--saida', path.join(pasta, 'storyboard')], true);
    r.storyboard = JSON.parse(out.trim().split('\n').pop()).storyboard;
    if (!flag('--sem-portoes') && !br.aprovado?.storyboard) { log(`portão: revise ${r.storyboard} e marque aprovado.storyboard`); r.etapa = 'aguardando-storyboard'; continue; }
  }
  if (passou('storyboard')) continue;

  // 5. Trilha sintetizada (sem licença de terceiros). Música licenciada só com registro em licencas.md.
  r.etapa = 'trilha';
  if (br.trilha) {
    const t = br.trilha;
    node('scripts/som.mjs', ['--estilo', t.estilo, '--bpm', String(t.bpm), '--seg', String(t.seg), '--sfx', t.sfx ?? '', '--saida', path.join('assets', t.saida)]);
  }
  if (passou('trilha')) continue;

  // 6. Render (+ variações), 7. revisão, 8. exportação
  const saida = path.join('renders', nome);
  const variacoes = [{nome: null, props: {}}, ...(br.variacoes ?? [])];
  for (const v of variacoes) {
    let arqProps = propsArq;
    if (v.nome) {
      arqProps = path.join(pasta, `props.${v.nome}.json`);
      fs.writeFileSync(arqProps, JSON.stringify({...JSON.parse(textoProps), ...v.props}, null, 2));
    }
    r.etapa = 'render';
    const out = node('scripts/render.mjs', [template, arqProps, '--formatos', formatos.join(','), '--saida', v.nome ? path.join(saida, v.nome) : saida], true);
    const {renders} = JSON.parse(out.trim().split('\n').pop());
    for (const mp4 of renders) {
      if (ate === 'render') { r.renders.push({mp4}); continue; }
      r.etapa = 'revisao';
      const qa = JSON.parse(node('scripts/qa.mjs', [mp4], true));
      if (qa.quadros_pretos > 0) r.avisos.push(`${path.basename(mp4)}: ${qa.quadros_pretos} quadros pretos.`);
      if (ate !== 'revisao' && br.exportar?.length) { r.etapa = 'exportacao'; node('scripts/export.mjs', [mp4, br.exportar.join(',')]); }
      r.renders.push({mp4, folha: qa.folha_de_contato, duracao: qa.duracao_s});
    }
  }
  r.etapa = 'pronto';
  log('pronto. Abra a folha de contato de cada vídeo e assista antes de entregar.');
}
console.log(JSON.stringify(relatorio, null, 2));
