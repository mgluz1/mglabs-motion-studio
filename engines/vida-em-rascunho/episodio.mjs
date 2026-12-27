#!/usr/bin/env node
// Ponte para o motor do kit do Vida em Rascunho, sem copiar o kit.
// Roda só as etapas locais e sem custo: conferir.py e fazer_tudo.py.
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {join} from 'node:path';

const kit = process.env.VIDA_KIT;
const episodio = process.argv[2];
if (!kit || !existsSync(join(kit, 'COMECE AQUI.txt'))) {
  console.error('Defina VIDA_KIT com a pasta engine/ do repositório vidaemrascunho.');
  process.exit(1);
}
if (!episodio) { console.error('Uso: node engines/vida-em-rascunho/episodio.mjs "Meus Videos/<slug>"'); process.exit(1); }
const py = process.platform === 'win32' ? 'python' : 'python3';
for (const etapa of ['conferir.py', 'fazer_tudo.py']) {
  const r = spawnSync(py, [join('sistema', 'ferramentas', etapa), episodio], {cwd: kit, stdio: 'inherit'});
  if (r.status !== 0) process.exit(r.status ?? 1);
}
