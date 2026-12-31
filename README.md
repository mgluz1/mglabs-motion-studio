<p align="center"><img src="docs/img/banner.png" alt="MGLabs Motion Studio: vídeos feitos por código, com a cara de cada marca" width="100%"></p>

# MGLabs Motion Studio

Estúdio audiovisual por código da MGLabs. Uma URL, um repositório, prints, imagens de produto, um roteiro, uma ideia ou um vídeo de referência viram vídeo pronto para publicar, em 9:16, 4:5, 1:1 e 16:9, com a identidade de cada projeto: promos de app, site e SaaS, comerciais de produto em 3D, demos, motion graphics, tipografia cinética, Reels, Shorts, anúncios, histórias animadas e vinhetas de logo.

Atende MGLabs, Salvaeh, Adv Controller, Vida em Rascunho, Além do Olympus e sites e apps de clientes.

## Começar

```bash
npm install
npm run studio          # prévia ao vivo no Remotion Studio
node scripts/selecionar.mjs --texto "comercial de um perfume"   # qual motor e template usar
node scripts/produzir.mjs projects/case-hm2 --sem-portoes      # do briefing ao vídeo revisado
```

Precisa de Node 22+ e FFmpeg no PATH. O Chrome é achado sozinho; se não houver, defina `REMOTION_CHROME`.

## Do pedido ao vídeo

Briefing → pesquisa → direção criativa → roteiro → storyboard → seleção de ferramentas → implementação → prévia → render → revisão → exportação.

1. Escreva `projects/<projeto>/briefing.json` (modelo em `projects/case-hm2`). O seletor escolhe motor, template e peças.
2. `node capture/capture.mjs https://site.com meu-slug` captura telas e lê a identidade do site.
3. Escreva os textos reais em `projects/<projeto>/props.json` e aprove o storyboard que `scripts/storyboard.mjs` gera.
4. `node scripts/produzir.mjs projects/<projeto>` gera a trilha, renderiza os formatos e variações, revisa e exporta. Aceita vários projetos de uma vez.

## O que tem aqui

| | |
|---|---|
| Motores | Remotion (núcleo, com Three.js), Manim e HyperFrames sob demanda, ponte para o kit do Vida em Rascunho |
| Templates | `AppLaunch`, `AnuncioAdesivo`, `StoryAdesivo`, `SitePremium`, `SaasDemo`, `ProdutoCinematico`, `Narrativa2D`, `LogoReveal`, `SiteShowcase`, `KineticTeaser`, `Banner` |
| Biblioteca | Texto animado, grade de batidas, câmera 2D e 3D, transições cinematográficas, mockups, UI animada, gráficos, partículas, palco de produto, frasco 3D, personagem de rabisco ([biblioteca](docs/biblioteca.md)) |
| Som | Trilhas e efeitos sintetizados no próprio estúdio, sem licença de terceiros |
| Repertório | 37 repositórios auditados e classificados ([catálogo](docs/catalogo.md)) |
| Marcas | MGLabs, Vida em Rascunho e Salvaeh (confirmadas), Adv Controller (conferir), Orvalho Nº 7 (fictícia, para testes) |

## Banner

O banner acima é gerado pelo próprio estúdio, a partir de quadros dos vídeos de teste:

```bash
npx remotion still engines/remotion/index.ts Banner docs/img/banner.png --scale=2
```

Texto e imagens em `projects/readme/banner.props.json`.

## Documentos

- [Inventário](docs/inventario.md) · [Auditoria das ferramentas](docs/auditoria.md)
- [Catálogo dos 37 repositórios](docs/catalogo.md) · [Biblioteca](docs/biblioteca.md)
- [Arquitetura](docs/arquitetura.md) · [Matriz de decisão](docs/matriz-de-decisao.md) · [Fases](docs/roadmap.md)
- [Diretrizes do estúdio](docs/diretrizes.md)
- Agentes: [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), [skill](skills/mglabs-motion-studio/SKILL.md)

## Licenças

O código deste repositório é da MGLabs. O Remotion é gratuito para pessoa física e empresas de até 3 funcionários ([licença](https://www.remotion.dev/license)).
Fontes DM Sans, DM Mono, Bodoni Moda, Geist, Geist Mono e EB Garamond sob SIL OFL 1.1 e Permanent Marker sob Apache-2.0 (arquivos e licenças em `assets/fonts/`). Veja `docs/auditoria.md`.
