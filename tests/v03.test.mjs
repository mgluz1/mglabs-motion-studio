import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('toda marca tem acabamento com valores em faixa segura', () => {
  for (const f of fs.readdirSync('brands').filter((f) => f.endsWith('.json'))) {
    const a = JSON.parse(fs.readFileSync(`brands/${f}`, 'utf8')).acabamento;
    assert.ok(a, `${f}: sem acabamento`);
    assert.ok(a.contraste >= 0.8 && a.contraste <= 1.3, `${f}: contraste`);
    assert.ok(a.saturacao >= 0.6 && a.saturacao <= 1.4, `${f}: saturação`);
    assert.ok(a.temperatura >= -1 && a.temperatura <= 1, `${f}: temperatura`);
    assert.ok(a.vinheta >= 0 && a.vinheta <= 0.6, `${f}: vinheta`);
    assert.ok(a.grao >= 0 && a.grao <= 0.2, `${f}: grão`);
  }
});

test('marcas de fundo claro usam vinheta fraca', () => {
  for (const f of fs.readdirSync('brands').filter((f) => f.endsWith('.json'))) {
    const b = JSON.parse(fs.readFileSync(`brands/${f}`, 'utf8'));
    const hex = b.cores.fundo.replace('#', '');
    const luz = (parseInt(hex.slice(0, 2), 16) + parseInt(hex.slice(2, 4), 16) + parseInt(hex.slice(4, 6), 16)) / 3;
    if (luz > 200) assert.ok(b.acabamento.vinheta <= 0.12, `${f}: vinheta ${b.acabamento.vinheta} em fundo claro`);
  }
});

test('todos os templates de vídeo passam pelo acabamento', () => {
  for (const f of fs.readdirSync('templates').filter((f) => f.endsWith('.tsx') && f !== 'Banner.tsx')) {
    assert.match(fs.readFileSync(`templates/${f}`, 'utf8'), /<Acabamento brand=\{brand\}>/, f);
  }
});

test('three fica abaixo de 0.188 por causa do postprocessing', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  assert.match(pkg.dependencies.three, /0\.187/);
});
