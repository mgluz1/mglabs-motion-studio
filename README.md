<p align="center"><img src="docs/img/banner.png" alt="MGLabs Motion Studio: vídeos feitos por código, com a cara de cada marca" width="100%"></p>

# MGLabs Motion Studio

Fábrica de vídeos por código da MGLabs. Uma URL, um repositório, um roteiro ou uma ideia viram vídeo pronto para publicar, em vertical, quadrado e horizontal, com a identidade de cada projeto.

Atende MGLabs, Salvaeh, Adv Controller, Vida em Rascunho, Além do Olympus e sites e apps de clientes.

## Começar

```bash
npm install
npm run studio          # prévia ao vivo no Remotion Studio
npm run batch -- projects/exemplo-mglabs/job.json
```

Precisa de Node 22+ e FFmpeg no PATH. O Chrome é achado sozinho; se não houver, defina `REMOTION_CHROME`.

## Do pedido ao vídeo

1. `node capture/capture.mjs https://site.com meu-slug` captura telas desktop e mobile e lê a identidade do site.
2. Crie `projects/<projeto>/<video>.props.json` e `job.json` (copie de `projects/exemplo-mglabs`).
3. `node scripts/batch.mjs projects/<projeto>/job.json` renderiza os formatos, exporta MP4, WebM, GIF e pôster e gera a folha de revisão.

## O que tem aqui

| | |
|---|---|
| Motores | Remotion (núcleo), Manim e HyperFrames sob demanda, ponte para o kit do Vida em Rascunho |
| Templates | `SiteShowcase` (site no notebook e no celular, destaques e chamada), `KineticTeaser` (tipografia cinética) e `Banner` (imagem estática, como a deste README) |
| Componentes | Molduras de notebook, celular e navegador, rolagem de página, título cinético, rótulo, cartão, cursor, legenda, fundo da marca |
| Animações | Curvas da marca, entradas por máscara, câmera com zoom e parallax, transições, tremor de rabisco |
| Marcas | MGLabs (confirmada), Vida em Rascunho (confirmada), Salvaeh e Adv Controller (conferir) |

## Banner

O banner acima é gerado pelo próprio estúdio, a partir de quadros dos vídeos de teste:

```bash
npx remotion still engines/remotion/index.ts Banner docs/img/banner.png --scale=2
```

Texto e imagens em `projects/readme/banner.props.json`.

## Documentos

- [Inventário](docs/inventario.md) · [Auditoria das ferramentas](docs/auditoria.md)
- [Arquitetura](docs/arquitetura.md) · [Matriz de decisão](docs/matriz-de-decisao.md) · [Fases](docs/roadmap.md)
- Agentes: [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), [skill](skills/mglabs-motion-studio/SKILL.md)

## Licenças

O código deste repositório é da MGLabs. O Remotion é gratuito para pessoa física e empresas de até 3 funcionários ([licença](https://www.remotion.dev/license)).
Fontes DM Sans, DM Mono e Bodoni Moda sob SIL OFL 1.1 (arquivos em `assets/fonts/mglabs`). Veja `docs/auditoria.md`.
