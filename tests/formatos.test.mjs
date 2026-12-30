import {test} from 'node:test';
import assert from 'node:assert/strict';
import {FORMATOS, classificar} from '../engines/remotion/formats.ts';

test('formatos de entrega: 9:16, 4:5, 1:1 e 16:9', () => {
  const tamanhos = Object.fromEntries(Object.entries(FORMATOS).map(([n, f]) => [n, `${f.width}x${f.height}`]));
  assert.deepEqual(tamanhos, {vertical: '1080x1920', retrato: '1080x1350', quadrado: '1080x1080', horizontal: '1920x1080'});
});

test('4:5 usa o layout de feed, não o de tela cheia 9:16', () => {
  const de = (n) => classificar(FORMATOS[n].width, FORMATOS[n].height);
  assert.equal(de('vertical'), 'vertical');
  assert.equal(de('retrato'), 'quadrado');
  assert.equal(de('quadrado'), 'quadrado');
  assert.equal(de('horizontal'), 'horizontal');
});
