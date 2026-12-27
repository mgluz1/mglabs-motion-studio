import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, existsSync} from 'node:fs';

const hex = /^#[0-9a-f]{6}$/i;
const cor = (v) => hex.test(v) || /^rgba?\(/.test(v);

for (const arq of readdirSync('brands').filter((f) => f.endsWith('.json'))) {
  test(`marca ${arq} tem os campos e as cores válidas`, () => {
    const b = JSON.parse(readFileSync(`brands/${arq}`, 'utf8'));
    for (const k of ['id', 'nome', 'fonte', 'status', 'cores', 'fontes', 'movimento', 'assinatura', 'regras']) assert.ok(k in b, `falta ${k}`);
    for (const k of ['fundo', 'superficie', 'texto', 'secundario', 'primaria', 'primaria2', 'destaque', 'fio', 'escuro', 'noEscuro']) assert.ok(cor(b.cores[k]), `${k} inválida: ${b.cores[k]}`);
    for (const papel of ['corpo', 'titulo', 'mono']) {
      const f = b.fontes[papel];
      assert.ok(f?.familia && f?.licenca, `fonte ${papel} sem família ou licença`);
      if (f.arquivo) assert.ok(existsSync(`assets/${f.arquivo}`), `arquivo de fonte ausente: ${f.arquivo}`);
    }
    if (b.logo) assert.ok(existsSync(`assets/${b.logo}`), `logo ausente: ${b.logo}`);
    assert.equal(b.movimento.ritmo.length, 4);
  });
}

test('toda marca .json está registrada em brands/index.ts', () => {
  const idx = readFileSync('brands/index.ts', 'utf8');
  for (const arq of readdirSync('brands').filter((f) => f.endsWith('.json'))) assert.ok(idx.includes(`./${arq}`), `${arq} não registrada`);
});
