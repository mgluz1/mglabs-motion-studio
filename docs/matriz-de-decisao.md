# Matriz de decisão: qual ferramenta usar

Leia de cima para baixo e pare na primeira linha que bater com o pedido.

| Objetivo do vídeo | Motor | Template ou ponto de partida | Peças da biblioteca |
|---|---|---|---|
| Episódio do Vida em Rascunho ou do Além do Olympus | Kit "Desmontando o Vídeo" (`engines/vida-em-rascunho`) | `novo_video.py` no kit | Roteiro: skill `roteiro-viral-musica` |
| Chamada, vinheta ou Short de recorte desses canais | Remotion | `KineticTeaser` com `marca: vida-em-rascunho` | `Tremor`, `Captions` |
| Apresentar site, landing page ou portfólio de cliente | Remotion | `SiteShowcase` | `capture/`, `Laptop`, `Phone`, `ScrollShot`, `Camera` |
| Apresentar app ou SaaS (MGLABS OS, Salvaeh, Adv Controller) | Remotion | `SiteShowcase` hoje; `ProductDemo` na Fase 4 | `BrowserWindow`, `Cursor`, `FeatureCard` |
| Lançamento de produto, anúncio, Story curto | Remotion | `KineticTeaser` | `KineticTitle`, `Label`, `Saida` |
| Demonstrar uma funcionalidade passo a passo | Remotion | `ProductDemo` (Fase 4) | `Cursor` com cliques, `Camera` com zoom no detalhe |
| Muitos vídeos de uma vez (vários clientes, formatos ou textos) | Remotion | `scripts/batch.mjs` com `job.json` | Todas |
| Matemática, gráfico que se transforma, explicativo técnico | Manim → camada transparente no Remotion | `engines/manim` | `brands/*` para as cores |
| Objeto 3D, produto girando, cena com profundidade | Remotion + `@remotion/three` (instalar quando o primeiro vídeo pedir) | — | `Camera` |
| Ilustração vetorial animada já pronta em Lottie | Remotion + `@remotion/lottie` (instalar quando pedir) | — | — |
| Editar gravação sua (cortar silêncio, legendar, B-roll) | HyperFrames + referências do Herk Edit Kit | `engines/hyperframes` | — |
| Reaproveitar uma animação GSAP que já existe num site | Remotion com linha do tempo GSAP pausada e posicionada por quadro; se for página inteira, HyperFrames | — | — |
| Edit musical com congelamento, recorte e parallax (o edit de moto) | FFmpeg para cortes e quadros + Remotion para camadas e sincronia com a batida | — | `Camera`, `Parallax` |

## Regras de desempate

1. Prefira o motor que já está instalado (Remotion) a instalar outro.
2. Interface real sempre: capturas pelo `capture/`, nunca telas inventadas.
3. Um motor por vídeo. Camadas de outro motor entram como vídeo transparente, não como código misturado.
4. Motion, Anime.js, Konva, Two.js e Motion Canvas não entram no render: animam por tempo real ou duplicam o Remotion.

## Formatos

| Formato | Tamanho | Uso |
|---|---|---|
| `vertical` | 1080×1920 | Stories, Reels, Shorts, TikTok |
| `quadrado` | 1080×1080 | Feed, anúncios |
| `horizontal` | 1920×1080 | YouTube, LinkedIn, site, apresentação |

Exportações: MP4 (H.264), WebM (VP9), GIF (paleta própria, 12 fps, 540 px) e pôster PNG.
