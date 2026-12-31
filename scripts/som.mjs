#!/usr/bin/env node
/**
 * Gera trilha + efeitos sonoros sincronizados, 100% sintetizados (sem licença de terceiros).
 * Uso: node scripts/som.mjs --estilo pulso --bpm 120 --seg 16 --sfx "whoosh@1.5,impacto@4" --saida assets/audio/gerado/x.wav
 * Estilos: pulso (promo/app), cinematico (produto), suave (site/SaaS), rascunho (narrativa).
 */
import fs from 'node:fs';
import path from 'node:path';
import {trilha, criarBuffer, adicionarSfx, paraWav} from './lib/sintese.mjs';

const arg = (nome, padrao) => { const i = process.argv.indexOf(`--${nome}`); return i >= 0 ? process.argv[i + 1] : padrao; };
const estilo = arg('estilo', 'pulso');
const bpm = Number(arg('bpm', 120));
const seg = Number(arg('seg', 16));
const saida = arg('saida', `assets/audio/gerado/${estilo}-${bpm}.wav`);
const sfx = (arg('sfx', '') || '').split(',').filter(Boolean).map((s) => { const [tipo, t, g] = s.split(/[@:]/); return {tipo, t: Number(t), ganho: g ? Number(g) : undefined}; });

const buf = estilo === 'nenhum' ? criarBuffer(seg) : trilha({estilo, bpm, seg, semente: Number(arg('semente', 1))}); // nenhum = só efeitos, para mixar com uma música enviada
adicionarSfx(buf, sfx);
fs.mkdirSync(path.dirname(saida), {recursive: true});
fs.writeFileSync(saida, paraWav(buf, seg));
console.log(`Trilha ${estilo} ${bpm} BPM, ${seg}s, ${sfx.length} efeitos → ${saida}`);
