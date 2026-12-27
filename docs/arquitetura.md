# Arquitetura (v0.2)

```
URL · repositório · prints · imagens de produto · marca · roteiro · ideia · vídeo de referência
        │
        ▼
 projects/<p>/briefing.json ──► scripts/selecionar.mjs ──► plano.json (motor, template, peças, referências, avisos)
        │                              ▲
        │                       catalog/repertorio.json (37 repositórios) + catalog/planos.json (receitas de plano)
        ▼
 capture/  ──► assets/captures/<slug>/          scripts/privados.mjs ──► assets/private/<marca>/ (fora do git)
        │
        ▼
 brands/<marca>.json  (cores, fontes, curvas, regras, fonte de cada valor)
        │
        ▼
 projects/<p>/props.json (roteiro e textos reais)  ──► portão: roteiro aprovado
        │
        ▼
 scripts/storyboard.mjs (stills)  ──► portão: storyboard aprovado
        │
        ▼
 scripts/som.mjs (trilha + efeitos sintetizados, na batida)
        │
        ▼
 templates/ ◄── components/ + animations/      engines/remotion (template × formato)
        │
        ▼
 scripts/render → scripts/qa (folha de contato) → scripts/export  ──►  renders/<p>/
```

`scripts/produzir.mjs` amarra tudo isso, para um ou vários projetos, com variações e `--ate <etapa>`.

## Pastas

| Pasta | Conteúdo |
|---|---|
| `catalog/` | `repertorio.json` (os 37 repositórios classificados) e `planos.json` (receitas de plano) |
| `engines/` | Remotion (núcleo, com `@remotion/three` e `@remotion/motion-blur`), Manim e HyperFrames sob demanda, ponte para o kit do Vida em Rascunho |
| `components/` | Molduras, interface (`ui/`), 3D (`three/`), áudio (`audio/`), partículas, palco de produto, logo, personagem |
| `animations/` | Curvas, entradas, texto, batida, aleatório com semente, câmera 2D e 3D, transições, sequenciador, tremor |
| `templates/` | 8 vídeos completos e parametrizados + `Banner` (still) |
| `brands/` | Uma identidade por marca, com a fonte de cada valor. `demo-orvalho` é fictícia |
| `assets/` | Pasta pública do Remotion: fontes, logos, capturas de cases. `private/`, `captures/` e `audio/gerado/` ficam fora do git |
| `capture/` | Captura de interfaces com Playwright |
| `scripts/` | Seleção, produção, storyboard, som, render, revisão, exportação, lote, catálogo, privados |
| `skills/` | Skill `mglabs-motion-studio` (fonte única; cópias em `.claude/skills` e `.agents/skills`) |
| `projects/` | Um diretório por vídeo: `briefing.json`, `props.json`, `plano.json`, `storyboard/`. `privado/` fica fora do git |
| `references/` | Referências e licenças |
| `renders/` | Saídas (fora do git) |
| `tests/` | Marcas, projetos, scripts, catálogo, seletor, som e segurança do repositório público |
| `docs/` | Inventário, auditoria, catálogo, matriz, biblioteca, arquitetura, roteiro |

## Como crescer

- **Nova marca:** copie `brands/mglabs.json`, preencha a partir da fonte real e registre em `brands/index.ts`.
- **Novo template:** crie em `templates/`, exporte schema zod e duração, registre em `engines/remotion/Root.tsx` e acrescente a regra em `scripts/lib/selecionar.mjs`. Ele ganha os três formatos. Os testes conferem o registro.
- **Novo repositório no repertório:** audite (licença, último commit, instaladores) e acrescente em `catalog/repertorio.json`; rode `node scripts/catalogo.mjs`.
- **Novo formato:** some em `engines/remotion/formats.ts`.

## Portabilidade

Node 22+ e FFmpeg no PATH em macOS, Windows e nuvem. O Chrome é achado sozinho (`scripts/lib/chrome.mjs`) ou por `REMOTION_CHROME`. 3D com `REMOTION_GL=angle` (Windows e macOS também aceitam `angle`). Sem caminhos fixos, sem links simbólicos, áudio sintetizado em JavaScript puro.
