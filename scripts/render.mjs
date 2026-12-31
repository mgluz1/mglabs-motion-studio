#!/usr/bin/env node
// Renderiza um template em um ou mais formatos.
// Uso: node scripts/render.mjs <Template> <props.json> [--formatos vertical,retrato,quadrado,horizontal] [--saida renders/<nome>] [--crf 18]
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {resolve, basename, dirname} from 'node:path';
import {findChrome} from './lib/chrome.mjs';

const [template, propsArq, ...resto] = process.argv.slice(2);
if (!template || !propsArq) {
  console.error('Uso: node scripts/render.mjs <Template> <props.json> [--formatos a,b] [--saida pasta] [--crf 18]');
  process.exit(1);
}
const opt = (n, d) => (resto.includes(n) ? resto[resto.indexOf(n) + 1] : d);
const formatos = opt('--formatos', 'vertical').split(',');
const saida = resolve(opt('--saida', `renders/${basename(dirname(resolve(propsArq)))}`));
const crf = opt('--crf', '18');
mkdirSync(saida, {recursive: true});
// Sem Chrome local, o Remotion baixa o próprio (falha em rede restrita).
const chrome = process.env.REMOTION_CHROME || (() => { try { return findChrome(); } catch { return null; } })();

const arquivos = [];
for (const f of formatos) {
  const id = `${template}-${f}`;
  const out = resolve(saida, `${template}-${f}.mp4`);
  console.log(`▶ ${id} → ${out}`);
  const args = ['remotion', 'render', 'engines/remotion/index.ts', id, out, `--props=${resolve(propsArq)}`, `--crf=${crf}`, '--codec=h264', '--color-space=bt709', '--log=error'];
  if (chrome) args.push(`--browser-executable=${chrome}`);
  if (process.env.REMOTION_GL) args.push(`--gl=${process.env.REMOTION_GL}`);
  if (process.env.REMOTION_CONCURRENCY) args.push(`--concurrency=${process.env.REMOTION_CONCURRENCY}`);
  execFileSync('npx', args, {stdio: 'inherit'});
  arquivos.push(out);
}
console.log(JSON.stringify({renders: arquivos}));
