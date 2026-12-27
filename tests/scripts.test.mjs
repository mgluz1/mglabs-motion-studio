import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';

for (const s of ['capture/capture.mjs', 'scripts/render.mjs', 'scripts/batch.mjs', 'scripts/export.mjs', 'scripts/qa.mjs', 'scripts/sync-skills.mjs', 'scripts/lib/chrome.mjs', 'engines/vida-em-rascunho/episodio.mjs']) {
  test(`${s} compila`, () => { execFileSync('node', ['--check', s]); assert.ok(true); });
}

test('cópias da skill iguais à fonte', () => {
  const fonte = readFileSync('skills/mglabs-motion-studio/SKILL.md', 'utf8');
  for (const d of ['.claude/skills', '.agents/skills']) assert.equal(readFileSync(`${d}/mglabs-motion-studio/SKILL.md`, 'utf8'), fonte, `${d} desatualizada: rode node scripts/sync-skills.mjs`);
});
