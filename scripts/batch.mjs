#!/usr/bin/env node
// Produção em lote: lê projects/<projeto>/job.json, renderiza cada vídeo em cada formato,
// exporta e roda a revisão visual. Um job pode listar vários projetos de uma vez com --todos.
// Uso: node scripts/batch.mjs projects/<projeto>/job.json   |   node scripts/batch.mjs --todos
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {resolve, dirname, join} from 'node:path';
import {execFileSync} from 'node:child_process';

const arg = process.argv[2];
const jobs = arg === '--todos'
  ? readdirSync('projects').map((p) => join('projects', p, 'job.json')).filter(existsSync)
  : [arg];
if (!jobs[0]) { console.error('Uso: node scripts/batch.mjs projects/<projeto>/job.json | --todos'); process.exit(1); }

const resumo = [];
for (const jobArq of jobs) {
  const job = JSON.parse(readFileSync(jobArq, 'utf8'));
  const pasta = dirname(resolve(jobArq));
  const saida = resolve('renders', job.projeto);
  if (job.captura && !existsSync(resolve('assets/captures', job.captura.slug, 'captura.json'))) {
    execFileSync('node', ['capture/capture.mjs', job.captura.url, job.captura.slug], {stdio: 'inherit'});
  }
  for (const v of job.videos) {
    const props = join(pasta, v.props);
    const out = execFileSync('node', ['scripts/render.mjs', v.template, props, '--formatos', v.formatos.join(','), '--saida', saida], {stdio: ['ignore', 'pipe', 'inherit']}).toString();
    const {renders} = JSON.parse(out.trim().split('\n').pop());
    for (const mp4 of renders) {
      const extras = (v.exportar || []).filter((e) => e !== 'mp4');
      if (extras.length) execFileSync('node', ['scripts/export.mjs', mp4, extras.join(',')], {stdio: 'inherit'});
      const qa = JSON.parse(execFileSync('node', ['scripts/qa.mjs', mp4]).toString());
      resumo.push(qa);
    }
  }
}
console.table(resumo.map((r) => ({arquivo: r.arquivo.split('/renders/')[1], resolucao: r.resolucao, duracao: r.duracao_s, pretos: r.quadros_pretos})));
