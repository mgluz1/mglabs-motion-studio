#!/usr/bin/env node
// Gera docs/catalogo.md a partir de catalog/repertorio.json (a fonte única do catálogo).
import fs from 'node:fs';

const c = JSON.parse(fs.readFileSync('catalog/repertorio.json', 'utf8'));
const NOMES = {
  'motor-principal': 'Motor principal', 'motor-complementar': 'Motor complementar', 'biblioteca-auxiliar': 'Biblioteca auxiliar',
  'skill-para-agentes': 'Skill para agentes', 'referencia-criativa': 'Referência criativa', 'componente-reutilizavel': 'Componente reutilizável',
  'pipeline-de-producao': 'Pipeline de produção',
};
const linhas = [
  '# Catálogo dos 37 repositórios',
  '',
  `Gerado por \`node scripts/catalogo.mjs\` a partir de \`catalog/repertorio.json\`. Auditoria de ${c.auditadoEm}. ${c.metodo}`,
  '',
  'Modos: **instalado** (no package.json e no render), **sob demanda** (instala só no projeto que precisar), **referência** (nada instalado nem copiado; a ideia foi reescrita em código nosso).',
  '',
];
for (const cat of c.categorias) {
  const repos = c.repos.filter((r) => r.categoria === cat);
  if (!repos.length) continue;
  linhas.push(`## ${NOMES[cat]} (${repos.length})`, '', '| Repositório | Modo | Licença | Último commit | Como entra no studio | Limitações |', '|---|---|---|---|---|---|');
  for (const r of repos) linhas.push(`| [${r.nome}](${r.url}) | ${r.modo} | ${r.licenca} | ${r.ultimoCommit} | ${r.usoNoStudio} | ${r.limitacoes} |`);
  linhas.push('');
}
linhas.push('## Sobreposições', '', '| Repositório | Sobrepõe |', '|---|---|');
for (const r of c.repos) if (r.sobreposicoes?.length) linhas.push(`| ${r.nome} | ${r.sobreposicoes.join(', ')} |`);
linhas.push('', '## Ferramentas de base', '');
for (const f of c.ferramentasDeBase) linhas.push(`- [${f.nome}](${f.url}) (${f.licenca}): ${f.uso}`);
fs.writeFileSync('docs/catalogo.md', linhas.join('\n') + '\n');
console.log(`docs/catalogo.md: ${c.repos.length} repositórios`);
