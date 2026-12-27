# Arquitetura

```
URL / repositório / roteiro / ideia
        │
        ▼
 capture/  ──► assets/captures/<slug>/  (telas desktop e mobile + identidade lida do site)
        │
        ▼
 brands/<marca>.json  ◄── identidade aprovada (cores, fontes, curvas de movimento, regras)
        │
        ▼
 projects/<projeto>/  (props.json por vídeo + job.json com formatos e exportações)
        │
        ▼
 templates/  ◄── components/ + animations/
        │
        ▼
 engines/remotion  (uma composição por template × formato)
        │
        ▼
 scripts/render → scripts/export → scripts/qa  ──►  renders/<projeto>/
```

## Pastas

| Pasta | Conteúdo |
|---|---|
| `engines/` | Remotion (núcleo), Manim e HyperFrames sob demanda, ponte para o kit do Vida em Rascunho |
| `components/` | Peças visuais: molduras de aparelho, rolagem de página, título cinético, rótulo, cartão, cursor, legenda, fundo da marca, fontes |
| `animations/` | Curvas e atrasos da marca, entradas, câmera (zoom, pan, parallax), transições, tremor de rabisco |
| `templates/` | Vídeos completos e parametrizados (`SiteShowcase`, `KineticTeaser`) |
| `brands/` | Uma identidade por projeto, com a fonte de onde cada valor saiu |
| `assets/` | Pasta pública do Remotion: fontes, logos, capturas (capturas ficam fora do git) |
| `capture/` | Captura automática de interfaces com Playwright |
| `scripts/` | Render, exportação, revisão visual, lote e utilitários |
| `skills/` | Skill `mglabs-motion-studio` (fonte única; cópias em `.claude/skills` e `.agents/skills`) |
| `projects/` | Um diretório por vídeo ou campanha |
| `references/` | Referências criativas e técnicas, sempre com licença |
| `renders/` | Saídas (fora do git) |
| `tests/` | Validação de marcas, projetos e scripts |
| `docs/` | Inventário, auditoria, matriz de decisão, roteiro de fases |

## Como crescer

- **Nova marca:** copie `brands/mglabs.json`, preencha a partir do site real (o `captura.json` traz as variáveis CSS e as fontes usadas) e registre em `brands/index.ts`.
- **Novo template:** crie em `templates/`, exporte o schema zod e a duração, registre em `engines/remotion/Root.tsx`. Ele ganha os três formatos.
- **Novo formato:** some em `engines/remotion/formats.ts`.

## Portabilidade

Node 22+ e FFmpeg no PATH em macOS, Windows e nuvem. O Chrome é achado sozinho (`scripts/lib/chrome.mjs`) ou por `REMOTION_CHROME`.
Sem caminhos fixos de sistema, sem links simbólicos (as cópias da skill são arquivos normais).
