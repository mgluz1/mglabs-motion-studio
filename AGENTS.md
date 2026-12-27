# MGLabs Motion Studio · instruções para agentes

Vale para Claude Code, Codex, Antigravity e qualquer agente que leia `AGENTS.md`.

## Sempre

- Para qualquer pedido de vídeo, leia e siga `skills/mglabs-motion-studio/SKILL.md` (cópias em `.claude/skills` e `.agents/skills`; edite só a de `skills/` e rode `node scripts/sync-skills.mjs`).
- Escolha o motor pela `docs/matriz-de-decisao.md`. Um motor por vídeo.
- Use a identidade de `brands/<marca>.json`. Valores marcados como "conferir" precisam ser confirmados no repositório da marca antes de publicar.
- Escreva em português do Brasil.

## Comandos

```bash
npm install                       # Node 22+, FFmpeg no PATH
npm run studio                    # Remotion Studio para prévia
node capture/capture.mjs <url> <slug>
node scripts/render.mjs <Template> <props.json> --formatos vertical,quadrado,horizontal
node scripts/batch.mjs projects/<projeto>/job.json
node scripts/export.mjs <video.mp4> webm,gif,poster
node scripts/qa.mjs <video.mp4>
npm test
```

Sem Chrome instalado, defina `REMOTION_CHROME` com o caminho de um Chrome ou Chrome Headless Shell.

## Limites

- Não altere código de produção de sites para fazer vídeo: capture, não edite.
- Não publique, não faça push, não envie arquivos a clientes e não gaste créditos (ElevenLabs, HyperFrames hospedado, geração de mídia) sem pedido do Miguel.
- Não copie o kit "Desmontando o Vídeo" para este repositório; use a ponte em `engines/vida-em-rascunho`.
- Não instale bibliotecas que a matriz marca como "não instalar" sem registrar o motivo em `docs/auditoria.md`.
- Texto na tela só de fonte real; o que faltar vira `[CONFIRMAR]`.
- Revise visualmente antes de dizer que um vídeo está pronto (`scripts/qa.mjs` e o último quadro).
