#!/usr/bin/env node
// Grava um tour animado de um site: rolagem, cliques e animações reais da página, em 60 qps exatos.
// O relógio da página é falso (capture/relogio.js): cada quadro avança 1/fps, então nada engasga e o
// resultado é igual a cada gravação. Por isso dá para dividir a tomada entre vários processos.
//
// Uso: node capture/tour.mjs <url> <roteiro.json> [--tomada desktop] [--partes 4] [--quadros 0,300,900 --folha pasta]
// Saída: assets/captures/<projeto>/<tomada>.mp4 e <tomada>.json (cursor, cliques e rolagem por quadro)
//
// Ações do roteiro (tempo em batidas; com bpm 60, em segundos): {em, ate, rola: y, curva?} · {em, ate, vai: seletor|[x,y], ponto?: [fx,fy]}
// · {em, clica: true} · {em, aperta: true} e {em, solta: true} (arrastar) · {em, ate, digita: texto} · {em, tecla: "Enter"}
// "somenteLeitura": true no roteiro bloqueia envio de formulário, links externos e qualquer pedido que não seja GET.
import {chromium} from 'playwright-core';
import {spawn, execFileSync} from 'node:child_process';
import {once} from 'node:events';
import {copyFileSync, mkdirSync, readFileSync, unlinkSync, writeFileSync} from 'node:fs';
import {basename, dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {findChrome} from '../scripts/lib/chrome.mjs';

const [url, arq, ...resto] = process.argv.slice(2);
const opt = (n, d) => (resto.includes(n) ? resto[resto.indexOf(n) + 1] : d);
if (!url || !arq) { console.error('Uso: node capture/tour.mjs <url> <roteiro.json> [--tomada nome] [--partes 4]'); process.exit(1); }
const R = JSON.parse(readFileSync(arq, 'utf8'));
const saida = resolve('assets/captures', basename(dirname(resolve(arq))));
mkdirSync(saida, {recursive: true});
const relogio = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'relogio.js'), 'utf8');
const dt = 1000 / R.fps;
const q = (b) => Math.round(b * (60 / R.bpm) * R.fps);
const curvas = {
  suave: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
  linear: (t) => { const a = 0.06; return t < a ? (t * t) / (2 * a) / (1 - a) : t > 1 - a ? 1 - ((1 - t) ** 2) / (2 * a) / (1 - a) : (t - a / 2) / (1 - a); },
  mao: (t) => 1 - (1 - t) ** 3 * (1 + 3 * t * (1 - t)),
};

async function gravar(nome, de, ate, destino, avulsos) {
  const T = R.tomadas[nome];
  const browser = await chromium.launch({executablePath: findChrome(), headless: true, args: [`--force-device-scale-factor=${T.escala}`]}); // sem isto o Chrome novo ignora a escala e grava em 1x
  const ctx = await browser.newContext({viewport: {width: T.largura, height: T.altura}, deviceScaleFactor: T.escala, isMobile: !!T.celular, hasTouch: !!T.celular, locale: 'pt-BR'});
  if (R.cookies) await ctx.addCookies(R.cookies.map((c) => ({...c, url})));
  if (R.somenteLeitura) {
    await ctx.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));
    await ctx.addInitScript(() => {
      addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); }, true);
      addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a && a.origin !== location.origin) e.preventDefault(); }, true);
      window.open = () => null;
    });
  }
  await ctx.addInitScript(relogio);
  const page = await ctx.newPage();
  await page.goto(url, {waitUntil: 'load', timeout: 60000});
  if (R.estilo) await page.addStyleTag({content: R.estilo});
  const passo = (n, y) => page.evaluate(async ([n, dt, y]) => { for (let i = 0; i < n; i++) await __tour.passo(dt, y); }, [n, dt, y ?? null]);
  // Carrega tudo com a entrada segurada: fontes, imagens preguiçosas e pedaços de JS.
  await passo(40); await page.waitForTimeout(1200); await passo(40);
  await page.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; }); await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await passo(20);
  let y = T.inicio ?? 0;
  if (y) { await page.evaluate(() => __tour.css(true)); for (let k = 1; k <= 60; k++) await passo(1, (y * k) / 60); await passo(100, y); }
  else await page.evaluate(() => __tour.css(true));

  const dpr = await page.evaluate(() => devicePixelRatio);
  if (dpr !== T.escala) throw new Error(`Escala ${dpr} em vez de ${T.escala}: a gravação sairia sem nitidez`);
  let [cx, cy] = T.cursor ?? [0, 0];
  const cdp = await ctx.newCDPSession(page);
  const foto = async () => Buffer.from((await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 95, optimizeForSpeed: true})).data, 'base64');
  const ff = destino && spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(R.fps), '-i', '-', '-vf', 'scale=in_range=pc:in_color_matrix=bt601:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+bicubic,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-g', '20', '-bf', '0', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', destino], {stdio: ['pipe', 'inherit', 'inherit']});
  const trilho = [];
  const ativas = new Map();
  let baixo = 0;
  for (let f = 0; f < ate; f++) {
    let clique = false;
    for (const a of T.acoes) {
      const ini = q(a.em);
      if (a.clica) {
        if (f === ini) { await page.mouse.down(); clique = true; baixo = 1; }
        if (f === ini + 5) { await page.mouse.up(); baixo = 0; }
        continue;
      }
      if (a.aperta || a.solta) { if (f === ini) { await page.mouse[a.aperta ? 'down' : 'up'](); clique = !!a.aperta; baixo = a.aperta ? 1 : 0; } continue; }
      if (a.tecla) { if (f === ini) await page.keyboard.press(a.tecla); continue; }
      const fim = q(a.ate);
      if (a.digita) { const n = a.digita.length; for (let k = 0; k < n; k++) if (f === ini + Math.round((k * (fim - ini)) / n)) await page.keyboard.type(a.digita[k]); continue; }
      if (f < ini || f > fim) continue;
      const t = (f - ini) / (fim - ini);
      if (a.rola !== undefined) {
        if (!ativas.has(a)) ativas.set(a, y);
        y = ativas.get(a) + (a.rola - ativas.get(a)) * curvas[a.curva ?? 'suave'](t);
      } else {
        if (!ativas.has(a)) ativas.set(a, [cx, cy]);
        const [ox, oy] = ativas.get(a);
        let alvo = a.vai;
        if (typeof alvo === 'string') {
          const c = await page.locator(alvo).first().boundingBox();
          if (!c) throw new Error(`Alvo não encontrado: ${alvo}`);
          const [fx, fy] = a.ponto ?? [0.55, 0.6];
          alvo = [c.x + c.width * fx, c.y + c.height * fy];
        }
        const e = curvas.mao(t);
        const arco = Math.sin(Math.PI * e) * Math.min(40, Math.hypot(alvo[0] - ox, alvo[1] - oy) * 0.08);
        cx = ox + (alvo[0] - ox) * e; cy = oy + (alvo[1] - oy) * e - arco;
      }
      if (a.vai) await page.mouse.move(cx, cy);
    }
    await passo(1, y);
    trilho.push([Math.round(cx * 10) / 10, Math.round(cy * 10) / 10, clique ? 1 : 0, Math.round(y), baixo]);
    if (avulsos) { if (avulsos.has(f)) writeFileSync(join(avulsos.pasta, `${nome}-${String(f).padStart(5, '0')}.jpg`), await foto()); }
    else if (f >= de && !ff.stdin.write(await foto())) await once(ff.stdin, 'drain');
  }
  if (ff) { ff.stdin.end(); await once(ff, 'close'); }
  await browser.close();
  return trilho;
}

const parte = opt('--parte', null);
const nomes = opt('--tomada', null)?.split(',') ?? Object.keys(R.tomadas);
if (parte) {
  const [de, ate, destino] = parte.split(':');
  // Cada parte simula desde o início, então o trilho da última é o da tomada inteira.
  writeFileSync(destino.replace(/mp4$/, 'json'), JSON.stringify(await gravar(nomes[0], +de, +ate, destino)));
} else if (opt('--quadros', null)) {
  const pasta = resolve(opt('--folha', 'renders/tour-folha')); mkdirSync(pasta, {recursive: true});
  const qs = new Set(opt('--quadros').split(',').map((b) => q(+b))); qs.pasta = pasta;
  const trilho = await gravar(nomes[0], 0, Math.max(...qs) + 1, null, qs);
  console.log(`${qs.size} quadros em ${pasta}; ${trilho.length} simulados`);
} else {
  const partes = +opt('--partes', 4);
  for (const nome of nomes) {
    const T = R.tomadas[nome];
    const total = q(T.batidas);
    const n = Math.max(1, Math.min(partes, Math.ceil(total / 400)));
    const arqs = await Promise.all(Array.from({length: n}, async (_, i) => {
      const de = Math.round((total * i) / n), ate = Math.round((total * (i + 1)) / n);
      const destino = join(saida, `${nome}.parte${i}.mp4`);
      const p = spawn(process.execPath, [fileURLToPath(import.meta.url), url, arq, '--tomada', nome, '--parte', `${de}:${ate}:${destino}`], {stdio: 'inherit'});
      const [cod] = await once(p, 'close');
      if (cod) throw new Error(`Parte ${i} de ${nome} falhou`);
      return destino;
    }));
    const lista = join(saida, `${nome}.txt`);
    writeFileSync(lista, arqs.map((a) => `file '${a}'`).join('\n'));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', join(saida, `${nome}.mp4`)]);
    copyFileSync(arqs.at(-1).replace(/mp4$/, 'json'), join(saida, `${nome}.json`));
    for (const a of arqs) { unlinkSync(a); unlinkSync(a.replace(/mp4$/, 'json')); }
    unlinkSync(lista);
    console.log(`✔ ${nome}: ${total} quadros`);
  }
}
