# MGLabs Motion Studio · instruções para agentes

Vale para Claude Code, Codex, Antigravity e qualquer agente que leia `AGENTS.md`. O conhecimento do studio fica dentro deste repositório: catálogo, matriz, biblioteca e skill.

## Sempre

- Siga `docs/diretrizes.md`: finalidade, padrão de qualidade, papéis, publicidade e formatos do estúdio.
- Para qualquer pedido de vídeo, leia e siga `skills/mglabs-motion-studio/SKILL.md` (cópias em `.claude/skills` e `.agents/skills`; edite só a de `skills/` e rode `node scripts/sync-skills.mjs`).
- Comece pelo seletor: `node scripts/selecionar.mjs --texto "<pedido>"` ou com `projects/<p>/briefing.json`. Ele devolve motor, template, componentes, referências do catálogo e avisos. A tabela equivalente está em `docs/matriz-de-decisao.md`. Um motor por vídeo.
- Antes de inventar uma peça, procure em `docs/biblioteca.md` e nas receitas de `catalog/planos.json`.
- Antes de instalar qualquer biblioteca, confira `catalog/repertorio.json` (licença, modo e limitações). AGPL e repositórios sem licença ficam só como referência.
- Use a identidade de `brands/<marca>.json`. Valores marcados como "conferir" precisam ser confirmados no repositório da marca antes de publicar.
- Escreva em português do Brasil.

## Comandos

```bash
npm install                       # Node 22+, FFmpeg no PATH
npm run studio                    # Remotion Studio para prévia
node scripts/selecionar.mjs --texto "promo do meu app"
node scripts/produzir.mjs projects/<p> [projects/<q>] [--ate storyboard] [--sem-portoes]
node scripts/storyboard.mjs <Template-formato> <props.json>
node scripts/som.mjs --estilo pulso --bpm 120 --seg 18 --sfx "whoosh@2.7,impacto@11" --saida assets/audio/gerado/<p>.wav
node capture/capture.mjs <url> <slug>
node scripts/render.mjs <Template> <props.json> --formatos vertical,retrato,quadrado,horizontal
node scripts/batch.mjs projects/<projeto>/job.json
node scripts/export.mjs <video.mp4> webm,gif,poster
node scripts/qa.mjs <video.mp4>
node scripts/catalogo.mjs         # regenera docs/catalogo.md
npm test
```

Sem Chrome instalado, defina `REMOTION_CHROME` com o caminho de um Chrome ou Chrome Headless Shell. Templates 3D pedem `REMOTION_GL=angle` (ou `swangle` sem GPU).

## Limites

- Repositório público: nada de `assets/private/`, `projects/privado/`, áudio gerado, renders ou anotações internas vai para o git. Material de repositório privado entra por `scripts/privados.mjs`.
- Trabalhe em branch e abra PR para revisão; não faça merge sem o Miguel.
- Não altere código de produção de sites para fazer vídeo: capture, não edite.
- Não publique, não envie arquivos a clientes e não gaste créditos (ElevenLabs, HyperFrames hospedado, geração de mídia) sem pedido do Miguel.
- Não execute instaladores de repositórios externos (`setup.sh`, `install.sh`, `setup.py`) sem revisar o script e registrar em `docs/auditoria.md`.
- Não copie o kit "Desmontando o Vídeo" para este repositório; use a ponte em `engines/vida-em-rascunho`.
- Texto na tela só de fonte real; o que faltar vira `[CONFIRMAR]`. Números em gráficos e KPIs só com dado do cliente.
- Música de terceiros só com licença registrada; o padrão é a trilha sintetizada (`scripts/som.mjs`).
- Revise visualmente antes de dizer que um vídeo está pronto (`scripts/qa.mjs`, folha de contato e último quadro).
