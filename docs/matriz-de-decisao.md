# Matriz de decisão: qual ferramenta usar

O seletor (`node scripts/selecionar.mjs`) aplica esta tabela automaticamente a partir do briefing. Leia de cima para baixo e pare na primeira linha que bater com o pedido.

| Objetivo do vídeo | Motor | Template | Peças da biblioteca | Referências do catálogo |
|---|---|---|---|---|
| Episódio do Vida em Rascunho ou do Além do Olympus | Kit "Desmontando o Vídeo" | `engines/vida-em-rascunho` | Roteiro: skill `roteiro-viral-musica` | — |
| Anúncio de app para o feed do X (16:9) | Remotion, 60 qps | `AnuncioAdesivo` | `Cena`, `Lanca`, `TituloAdesivo`, `Mascote`, `CartaoItem`, `Trilha` | referência enviada pelo Miguel (só linguagem de movimento) |
| Anúncio de app para story ou Reels (9:16) | Remotion, 60 qps | `StoryAdesivo` | os mesmos do `AnuncioAdesivo`, mais `AdesivoCapa` | `projects/salvaeh-x` |
| Lançamento de app, promo para redes | Remotion | `AppLaunch` | `Phone`, `FeedApp`, `Tilt3D`, `SplitChars`, `beat`, `Toast`, `Particulas` | product-launch-motion, hyperframes-motion-reel-skill, claude-motion-design |
| Apresentação premium de site ou case | Remotion | `SitePremium` (ou `SiteShowcase`, mais simples) | `Laptop`, `ScrollShot`, `Camera3D`, `Marker`, `Parallax` | video-shotcraft, lenis |
| Demo de SaaS ou funcionalidade | Remotion | `SaasDemo` | `BrowserWindow`, `Cursor`, `Spotlight`, `Toast`, `Kpi`, `Grafico` | affectui, video-shotcraft |
| Comercial cinematográfico de produto físico | Remotion + `@remotion/three` | `ProdutoCinematico` | `Frasco` (ou outro modelo), `ProductStage`, `LightSweep`, `Particulas`, `Ambiente` | three, react-three-fiber, drei |
| História animada 2D, explicativo com personagem | Remotion | `Narrativa2D` | `Personagem`, `Tremor`, `Sequenciador` | cth9191-animate, openfilm, motion-canvas |
| Vinheta de logo | Remotion | `LogoReveal` | `LogoReveal`, `Particulas` | lottiefiles-motion-design-skill |
| Frases, teaser, manifesto | Remotion | `KineticTeaser` | `KineticTitle`, `SplitChars` | iart-ai/motion-design-skills |
| Muitos vídeos de uma vez | Remotion | `scripts/produzir.mjs` com vários projetos e `variacoes` | Todas | — |
| Matemática, gráfico que se transforma | Manim → camada transparente no Remotion | `engines/manim` | cores de `brands/` | manim |
| Ilustração Lottie já pronta | Remotion + `@remotion/lottie` (sob demanda) | — | — | lottie-web |
| Editar gravação real (cortar silêncio, legendar, B-roll) | HyperFrames + fluxo do Herk Edit Kit | `engines/hyperframes` | — | herk-edit-kit, barty-bart-motion-graphics |
| Empresa com mais de 3 pessoas sem licença do Remotion | HyperFrames | `engines/hyperframes` | — | hyperframes, hyperframes-motion-reel-skill |
| Edit musical com congelamento e parallax | FFmpeg + Remotion | — | `Camera`, `Parallax`, `beat` | — |

## Regras de desempate

1. Prefira o motor instalado (Remotion) a instalar outro.
2. Interface real sempre: capturas pelo `capture/` ou telas desenhadas a partir da interface real do produto.
3. Um motor por vídeo. Camadas de outro motor entram como vídeo transparente.
4. Motion, Anime.js, GSAP, Konva, Two.js e Motion Canvas não entram no render do Remotion: animam por tempo real ou duplicam o motor (veja `docs/catalogo.md`).

## Formatos

| Formato | Tamanho | Uso |
|---|---|---|
| `vertical` | 1080×1920 | Stories, Reels, Shorts, TikTok |
| `retrato` | 1080×1350 | Feed 4:5 no Instagram, Facebook e Meta Ads |
| `quadrado` | 1080×1080 | Feed, anúncios |
| `horizontal` | 1920×1080 | YouTube, LinkedIn, site, apresentação |

Exportações: MP4 (H.264), WebM (VP9), GIF (paleta própria, 12 fps, 540 px) e pôster PNG.
