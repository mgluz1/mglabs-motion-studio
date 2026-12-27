#!/usr/bin/env node
// Copia skills/* para .claude/skills (Claude Code) e .agents/skills (Codex, Antigravity).
// Cópias normais, sem links simbólicos, para funcionar também no Windows.
import {cpSync, mkdirSync, readdirSync, rmSync} from 'node:fs';
for (const destino of ['.claude/skills', '.agents/skills']) {
  mkdirSync(destino, {recursive: true});
  for (const s of readdirSync('skills')) {
    rmSync(`${destino}/${s}`, {recursive: true, force: true});
    cpSync(`skills/${s}`, `${destino}/${s}`, {recursive: true});
  }
}
console.log('Skills sincronizadas em .claude/skills e .agents/skills');
