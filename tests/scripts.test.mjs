import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, delimiter} from 'node:path';

for (const s of ['capture/capture.mjs', 'scripts/render.mjs', 'scripts/batch.mjs', 'scripts/export.mjs', 'scripts/qa.mjs', 'scripts/sync-skills.mjs', 'scripts/lib/chrome.mjs', 'engines/vida-em-rascunho/episodio.mjs']) {
  test(`${s} compila`, () => { execFileSync('node', ['--check', s]); assert.ok(true); });
}

test('cópias da skill iguais à fonte', () => {
  const fonte = readFileSync('skills/mglabs-motion-studio/SKILL.md', 'utf8');
  for (const d of ['.claude/skills', '.agents/skills']) assert.equal(readFileSync(`${d}/mglabs-motion-studio/SKILL.md`, 'utf8'), fonte, `${d} desatualizada: rode node scripts/sync-skills.mjs`);
});

test('render usa o Chrome local mesmo sem REMOTION_CHROME', {skip: process.platform === 'win32'}, () => {
  const tmp = mkdtempSync(join(tmpdir(), 'render-'));
  try {
    const chrome = join(tmp, 'chrome');
    writeFileSync(chrome, '');
    // npx falso: só registra os argumentos, sem renderizar nada.
    writeFileSync(join(tmp, 'npx'), `#!/bin/sh\nprintf '%s\\n' "$@" > "${join(tmp, 'args')}"\n`, {mode: 0o755});
    const env = {...process.env, CHROME_PATH: chrome, PATH: `${tmp}${delimiter}${process.env.PATH}`};
    delete env.REMOTION_CHROME;
    execFileSync('node', ['scripts/render.mjs', 'KineticTeaser', 'projects/exemplo-mglabs/teaser.props.json', '--saida', join(tmp, 'saida')], {env, stdio: 'pipe'});
    assert.ok(readFileSync(join(tmp, 'args'), 'utf8').split('\n').includes(`--browser-executable=${chrome}`));
  } finally { rmSync(tmp, {recursive: true, force: true}); }
});
