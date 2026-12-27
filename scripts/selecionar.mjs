#!/usr/bin/env node
// Uso: node scripts/selecionar.mjs projects/<p>/briefing.json   (ou --texto "promo do meu app")
import fs from 'node:fs';
import {selecionar} from './lib/selecionar.mjs';

const args = process.argv.slice(2);
const i = args.indexOf('--texto');
const briefing = i >= 0 ? {objetivo: args[i + 1]} : JSON.parse(fs.readFileSync(args[0], 'utf8'));
const plano = selecionar(briefing);
console.log(JSON.stringify(plano, null, 2));
