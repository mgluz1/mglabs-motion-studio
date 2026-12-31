#!/usr/bin/env node
/**
 * Storyboard em stills: renderiza quadros-chave de uma composição e monta uma folha para aprovar
 * antes do render completo (portão "storyboard", ideia do cth9191/animate, implementação nossa).
 * Uso: node scripts/storyboard.mjs <Composicao> <props.json> [--quadros 0,90,210] [--n 8] [--saida pasta]
 */
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser, selectComposition, renderStill} from '@remotion/renderer';
import {findChrome} from './lib/chrome.mjs';

const [id, propsArq, ...resto] = process.argv.slice(2);
if (!id || !propsArq) { console.error('Uso: node scripts/storyboard.mjs <Composicao> <props.json> [--quadros a,b] [--n 8] [--saida pasta]'); process.exit(1); }
const opt = (n, d) => (resto.includes(n) ? resto[resto.indexOf(n) + 1] : d);
const inputProps = JSON.parse(fs.readFileSync(propsArq, 'utf8'));
const saida = path.resolve(opt('--saida', path.join(path.dirname(propsArq), 'storyboard')));
fs.mkdirSync(saida, {recursive: true});

const serveUrl = await bundle({entryPoint: path.resolve('engines/remotion/index.ts'), publicDir: path.resolve('assets')});
const browserExecutable = process.env.REMOTION_CHROME || (() => { try { return findChrome(); } catch { return null; } })();
const chromiumOptions = process.env.REMOTION_GL ? {gl: process.env.REMOTION_GL} : {};
const comp = await selectComposition({serveUrl, id, inputProps, browserExecutable, chromiumOptions});
const n = Number(opt('--n', 8));
const quadros = opt('--quadros', null)?.split(',').map(Number)
  ?? Array.from({length: n}, (_, i) => Math.min(comp.durationInFrames - 1, Math.round(((i + 0.5) / n) * comp.durationInFrames)));

// Um navegador só, quatro quadros por vez: a folha sai em segundos.
const navegador = await openBrowser('chrome', {browserExecutable, chromiumOptions});
const arquivos = quadros.map((frame, i) => path.join(saida, `${String(i).padStart(2, '0')}-q${frame}.jpg`));
const fila = [...quadros.entries()];
const operario = async () => {
  for (let v = fila.shift(); v; v = fila.shift()) {
    const [i, frame] = v;
    await renderStill({composition: comp, serveUrl, output: arquivos[i], frame, inputProps, imageFormat: 'jpeg', jpegQuality: 85, puppeteerInstance: navegador, logLevel: 'error'});
    console.log(`quadro ${frame} → ${path.basename(arquivos[i])}`);
  }
};
try { await Promise.all(Array.from({length: 4}, operario)); } finally { await navegador.close({silent: true}); }
const colunas = Math.min(4, arquivos.length);
const linhas = Math.ceil(arquivos.length / colunas);
const largura = comp.width > comp.height ? 480 : 270;
const entradas = arquivos.flatMap((a) => ['-i', a]);
const filtros = arquivos.map((_, i) => `[${i}]scale=${largura}:-2[s${i}]`).join(';');
const vazios = colunas * linhas - arquivos.length;
const pads = Array.from({length: vazios}, (_, k) => `color=c=black:s=${largura}x${Math.round((largura * comp.height) / comp.width / 2) * 2}[v${k}]`).join(';');
const nomes = [...arquivos.map((_, i) => `[s${i}]`), ...Array.from({length: vazios}, (_, k) => `[v${k}]`)].join('');
const layout = Array.from({length: colunas * linhas}, (_, i) => `${(i % colunas) === 0 ? '0' : Array.from({length: i % colunas}, () => 'w0').join('+')}_${Math.floor(i / colunas) === 0 ? '0' : Array.from({length: Math.floor(i / colunas)}, () => 'h0').join('+')}`).join('|');
const folha = path.join(saida, 'storyboard.jpg');
execFileSync('ffmpeg', ['-v', 'error', '-y', ...entradas, '-filter_complex', `${filtros}${pads ? ';' + pads : ''};${nomes}xstack=inputs=${colunas * linhas}:layout=${layout}`, '-frames:v', '1', folha]);
console.log(JSON.stringify({storyboard: folha, quadros}));
