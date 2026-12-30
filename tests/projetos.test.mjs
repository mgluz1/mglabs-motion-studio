import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, existsSync} from 'node:fs';

const templates = {SiteShowcase: ['marca', 'rotulo', 'titulo', 'url', 'capturaDesktop', 'capturaMobile', 'alturaDesktop', 'alturaMobile', 'destaques', 'chamada'], KineticTeaser: ['marca', 'rotulo', 'frases', 'fecho']};
const formatos = ['vertical', 'retrato', 'quadrado', 'horizontal'];

for (const p of readdirSync('projects')) {
  const job = `projects/${p}/job.json`;
  if (!existsSync(job)) continue;
  test(`projeto ${p}: job e props coerentes`, () => {
    const j = JSON.parse(readFileSync(job, 'utf8'));
    assert.equal(j.projeto, p);
    for (const v of j.videos) {
      assert.ok(v.template in templates, `template desconhecido ${v.template}`);
      for (const f of v.formatos) assert.ok(formatos.includes(f), `formato ${f}`);
      const props = JSON.parse(readFileSync(`projects/${p}/${v.props}`, 'utf8'));
      for (const k of templates[v.template]) assert.ok(k in props, `${v.props} sem ${k}`);
      assert.ok(existsSync(`brands/${props.marca}.json`), `marca ${props.marca} não existe`);
      if (props.destaques) assert.ok(props.destaques.length <= 3);
    }
  });
}

test('templates registrados no Root em todos os formatos', () => {
  const root = readFileSync('engines/remotion/Root.tsx', 'utf8');
  for (const t of Object.keys(templates)) assert.ok(root.includes(`id={\`${t}-\${nome}\`}`), `${t} fora do Root`);
});
