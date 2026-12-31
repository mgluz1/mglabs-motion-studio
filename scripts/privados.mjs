#!/usr/bin/env node
/**
 * Copia material de repositórios privados para assets/private/<marca> (fora do git).
 * Mascote animável: depois rode python3 scripts/vetorizar.py assets/private/salvaeh/simbolo-principal.png assets/private/salvaeh/mascote.json
 * Uso: SALVAEH_REPO=/caminho/do/salvaeh node scripts/privados.mjs salvaeh
 * O repositório do studio é público: nada copiado aqui pode ser commitado.
 */
import fs from 'node:fs';
import path from 'node:path';

const MAPAS = {
  salvaeh: {
    env: 'SALVAEH_REPO',
    arquivos: {
      'public/landing/turma.webp': 'turma-landing.webp',
      'public/logoSalvaEHprincipal.png': 'simbolo-principal.png',
      'public/landing/simbolos/simbolo-verde.webp': 'simbolo-verde.webp',
      ...Object.fromEntries(['focaccia', 'cafe-pinheiros', 'livro', 'planejar-semana', 'ruptura', 'pousada-ilhabela', 'bolo-cenoura', 'padaria']
        .map((c) => [`public/landing/capas/${c}.webp`, `capas/${c}.webp`])),
    },
  },
};

const marca = process.argv[2];
const mapa = MAPAS[marca];
if (!mapa) { console.error(`Marcas conhecidas: ${Object.keys(MAPAS).join(', ')}`); process.exit(1); }
const origem = process.env[mapa.env];
if (!origem || !fs.existsSync(origem)) { console.error(`Defina ${mapa.env} com a pasta do repositório (clone local).`); process.exit(1); }
const destino = path.join('assets/private', marca);
let n = 0;
for (const [de, para] of Object.entries(mapa.arquivos)) {
  const a = path.join(origem, de);
  if (!fs.existsSync(a)) { console.warn(`falta ${de}`); continue; }
  const b = path.join(destino, para);
  fs.mkdirSync(path.dirname(b), {recursive: true});
  fs.copyFileSync(a, b);
  n++;
}
console.log(`${n} arquivos copiados para ${destino} (ignorado pelo git).`);
