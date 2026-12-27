#!/usr/bin/env node
// Captura de interfaces reais: telas desktop e mobile (página inteira) e a identidade visual
// lida do próprio site (variáveis CSS, fontes, theme-color, cores mais usadas).
// Só lê o site. Nunca altera código de produção.
//
// Uso: node capture/capture.mjs <url> <slug> [--max-altura 6]
// Saída: assets/captures/<slug>/{desktop.png, desktop-full.png, mobile.png, mobile-full.png, captura.json}

import {chromium} from 'playwright-core';
import {mkdir, writeFile} from 'node:fs/promises';
import {resolve, join} from 'node:path';
import {findChrome} from '../scripts/lib/chrome.mjs';

const [url, slug, ...resto] = process.argv.slice(2);
if (!url || !slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Uso: node capture/capture.mjs <url> <slug-em-kebab-case>');
  process.exit(1);
}
const maxAltura = Number(resto[resto.indexOf('--max-altura') + 1]) || 6;
const saida = resolve('assets/captures', slug);
await mkdir(saida, {recursive: true});

const browser = await chromium.launch({executablePath: findChrome(), headless: true});
const perfis = {
  desktop: {viewport: {width: 1440, height: 900}, deviceScaleFactor: 1},
  mobile: {viewport: {width: 390, height: 844}, deviceScaleFactor: 2, isMobile: true, hasTouch: true},
};
const resultado = {url, slug, capturadoEm: new Date().toISOString(), telas: {}, identidade: null};

for (const [nome, perfil] of Object.entries(perfis)) {
  // reducedMotion: os sites da MGLabs mostram todo o conteúdo sem esperar animações de rolagem.
  const ctx = await browser.newContext({...perfil, reducedMotion: 'reduce', locale: 'pt-BR'});
  const page = await ctx.newPage();
  await page.goto(url, {waitUntil: 'networkidle', timeout: 60000});
  // Rola até o fim para disparar carregamento preguiçoso e volta ao topo.
  await page.evaluate(async () => {
    const passo = innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += passo) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
  await page.screenshot({path: join(saida, `${nome}.png`)});
  const larg = perfil.viewport.width;
  const altTotal = await page.evaluate(() => document.documentElement.scrollHeight);
  const alt = Math.min(altTotal, Math.round(larg * maxAltura));
  await page.setViewportSize({width: larg, height: alt});
  await page.waitForTimeout(400);
  await page.screenshot({path: join(saida, `${nome}-full.png`), clip: {x: 0, y: 0, width: larg, height: alt}});
  resultado.telas[nome] = {largura: larg, altura: alt, alturaRelativa: +(alt / larg).toFixed(3), alturaPagina: altTotal};

  if (nome === 'desktop') {
    resultado.identidade = await page.evaluate(() => {
      const vars = {};
      for (const sheet of Array.from(document.styleSheets)) {
        let regras; try { regras = sheet.cssRules; } catch { continue; }
        for (const r of Array.from(regras)) {
          if (r.selectorText === ':root') for (const p of Array.from(r.style)) if (p.startsWith('--')) vars[p] = r.style.getPropertyValue(p).trim();
        }
      }
      const conta = (lista) => Object.entries(lista.reduce((a, c) => ((a[c] = (a[c] || 0) + 1), a), {})).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([v, n]) => ({v, n}));
      const els = Array.from(document.querySelectorAll('body *')).slice(0, 3000);
      const cs = els.map((e) => getComputedStyle(e));
      return {
        titulo: document.title,
        themeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute('content') ?? null,
        variaveis: vars,
        fontes: conta(cs.map((s) => s.fontFamily.split(',')[0].replace(/["']/g, '').trim())),
        coresTexto: conta(cs.map((s) => s.color)),
        coresFundo: conta(cs.map((s) => s.backgroundColor).filter((c) => c !== 'rgba(0, 0, 0, 0)')),
        fundoBody: getComputedStyle(document.body).backgroundColor,
      };
    });
  }
  await ctx.close();
}
await browser.close();
await writeFile(join(saida, 'captura.json'), JSON.stringify(resultado, null, 2));
console.log(`Capturas em assets/captures/${slug}/`);
console.log(JSON.stringify(resultado.telas));
