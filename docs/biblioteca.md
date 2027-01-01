# Biblioteca

Tudo aqui é código nosso, determinístico (depende só de `useCurrentFrame()`) e adaptável a qualquer marca de `brands/`. Quando uma peça nasceu de uma ideia vista num dos 37 repositórios, o repositório está citado no catálogo (`docs/catalogo.md`), mas nenhum código foi copiado.

## Animação (`animations/`)

| Arquivo | Peças | Para quê |
|---|---|---|
| `easing.ts` | `curva`, `progresso`, `atrasoItem`, `ms` | Curvas e atrasos da marca |
| `reveal.tsx` | `RevealLinha`, `Surge` | Entrada com máscara e entrada simples |
| `text.tsx` | `SplitChars`, `Typewriter`, `Scramble`, `Counter`, `Marker`, `unidades` | Texto letra a letra, máquina de escrever, decodificação, número que conta, marca-texto |
| `beat.ts` | `b`, `compasso`, `pulso`, `batidas`, `quadrosPorBatida` | Grade de batidas: cortes e impactos no tempo da música |
| `random.ts` | `criarAleatorio`, `ruido` | Aleatório com semente e ruído suave (nunca `Math.random()`) |
| `camera.tsx` | `Camera`, `Parallax` | Zoom, pan e rotação 2D por quadros-chave |
| `camera3d.tsx` | `Camera3D`, `Handheld`, `useRackFocus`, `Tilt3D` | Dolly, órbita e inclinação em perspectiva; câmera na mão; troca de foco; mockup inclinado |
| `transitions.tsx` | `Saida`, `Transicao`, `LightSweep` | Cortina, empurrar, fade; íris, zoom, chicote, diagonal, luz, desfoque; faixa de luz |
| `sequencer.tsx` | `Sequenciador`, `inicios`, `duracaoTotal` | Cenas em ordem com sobreposição, sem somar quadros à mão |
| `tremor.tsx` | `Tremor` | Linha de rabisco que nunca para (Vida em Rascunho) |

## Componentes (`components/`)

| Arquivo | Peças | Para quê |
|---|---|---|
| `DeviceFrame.tsx` | `Laptop`, `Phone`, `Tablet`, `BrowserWindow` | Molduras desenhadas em CSS, sem imagem de aparelho de terceiros |
| `ScrollShot.tsx` | `ScrollShot` | Página inteira rolando dentro da moldura |
| `KineticTitle.tsx` | `KineticTitle` | Título palavra por palavra; `*ênfase*` na fonte editorial |
| `Captions.tsx` | `Captions` | Legenda palavra a palavra com tempos |
| `Cursor.tsx` | `Cursor` | Cursor com anel de clique |
| `FeatureCard.tsx`, `Label.tsx` | | Cartão e rótulo da marca |
| `BrandBackground.tsx`, `BrandFonts.tsx` | | Fundo e fontes locais da marca |
| `Particulas.tsx` | `Particulas` (poeira, bokeh, faíscas, confete) | Partículas com semente, função pura do quadro |
| `ProductStage.tsx` | `ProductStage`, `Grao` | Palco de produto com luz, reflexo e vinheta; grão de filme |
| `LogoReveal.tsx` | `LogoReveal` | Logo por traço (texto) ou abertura circular (imagem) |
| `Personagem.tsx` | `Personagem`, `Banco` | Personagem de rabisco com cachecol azul, 6 poses, versão jovem e velha |
| `ui/Toast.tsx` | `Toast` | Notificação que entra e sai |
| `ui/Kpi.tsx` | `Kpi` | Indicador com número que conta (só número real) |
| `ui/Grafico.tsx` | `GraficoBarras`, `GraficoLinha` | Barras que crescem e linha que se desenha |
| `ui/Spotlight.tsx` | `Spotlight` | Escurece tudo menos a área em foco |
| `ui/FeedApp.tsx` | `FeedApp` | Tela genérica de app de coleção (feed com capas, tipos e busca) |
| `three/Frasco.tsx` | `Frasco` | Frasco de perfume 3D genérico (torno + tampa facetada) |
| `three/Ambiente.tsx` | `Ambiente` | Reflexos de estúdio gerados localmente, sem HDRI baixado |
| `audio/Trilha.tsx` | `Trilha` | Trilha com fade de entrada e saída |

## Templates (`templates/`)

| Template | Duração | Uso | Exemplo |
|---|---|---|---|
| `SiteShowcase` | 16 s | Site, landing page, portfólio | `projects/exemplo-mglabs` |
| `SitePremium` | 16 s | Case de site com órbita 3D, celular e destaques | `projects/case-hm2` |
| `AppLaunch` | 36 batidas (18 s a 120 BPM) | Lançamento de app, sincronizado com a música | `projects/exemplo-app` |
| `AnuncioAdesivo` | 64 batidas (32 s a 120 BPM), só `-horizontal`, 60 qps | Anúncio de app: dor, virada, demonstração, prova e chamada, em linguagem de adesivo | `projects/salvaeh-x` |
| `StoryAdesivo` | igual ao `AnuncioAdesivo`, só `-vertical`, 60 qps | O mesmo anúncio redesenhado em pé, com as mesmas props. `itens[].imagem` e `aspecto` usam capas reais; `cenas` e `marcas` encaixam na música | `projects/salvaeh-story` |
| `SaasDemo` | 2,8 s + 4,4 s por passo + 3,2 s | Demo de SaaS com clique, foco, zoom e notificação | `projects/demo-controller` |
| `ProdutoCinematico` | 18 s | Comercial de produto físico em 3D | `projects/teste-perfume` |
| `TourNarrado` | `duracao` | Explicação de site com voz: retrato que entra na página, câmera na janela, legenda por palavra | `projects/exemplo-narrado` |
| `Narrativa2D` | soma dos planos | História em rabisco, planos parados, corte seco | `projects/teste-narrativa` |
| `KineticTeaser` | 1,8 s por frase + 2,5 s | Frases, teaser, manifesto | `projects/exemplo-mglabs` |
| `LogoReveal` | 3,2 s | Vinheta de abertura ou fecho | `projects/exemplo-logo` |
| `Banner` (still) | imagem | Banner de README e capas | `projects/readme` |

Cada template existe em `-vertical` (9:16), `-retrato` (4:5), `-quadrado` (1:1) e `-horizontal` (16:9).

## Linguagem de adesivo (`components/adesivo/`, `animations/lanca.tsx`)

- `Cena`: entra em velocidade, deriva e sai com antecipação; o corte seco cai no pico do movimento. `Lanca`: lança uma peça com mola, rotação e borrão medido pela velocidade real.
- `TituloAdesivo`: palavra por palavra; `*serifa itálica*`, `[caixa]`, `\n`. A itálica vem de `brand.fontes.enfase`, se existir.
- `Mascote`: símbolo da marca em camadas, com respiração, olhar e amassado. Gere com `scripts/vetorizar.py`; não redesenha.
- `Fundo`: `Raios`, `Reticula`, `Orbitas`. `Enfeites`: `Faisca`, `Estouro`, `Impacto`, `Rabisco`, `Toque`. `Pecas`: adesivos, `Bolha`, `CartaoItem`, capas ilustradas.
- SVG de tamanho zero não é desenhado pelo Chrome, mesmo com `overflow: visible`: use pelo menos 1 px.

## Som (`scripts/som.mjs`, `scripts/lib/sintese.mjs`)

Trilhas e efeitos sintetizados em Node, sem amostras de terceiros, com semente (o mesmo comando gera o mesmo arquivo).

- Estilos: `pulso` (app e promo), `cinematico` (produto), `suave` (site e SaaS), `rascunho` (narrativa, piano).
- Efeitos: `whoosh`, `impacto`, `riser`, `clique`, `pop`, `brilho`, marcados em segundos: `--sfx "whoosh@2.7,impacto@11"`.
- Saída em `assets/audio/gerado/` (fora do git). Música de terceiros só com licença registrada em `projects/<p>/licencas.md`.

## Padrões de movimento

- Hierarquia parada primeiro: o quadro tem que funcionar congelado. Anime só para esclarecer.
- Entradas com a curva `entrada` da marca; saídas mais rápidas que entradas.
- Um destaque de cor por vídeo. Texto com contraste de 4,5:1.
- Cortes na batida em vídeo com música (`beat.ts`); planos parados e corte seco no Vida em Rascunho.
- Receitas de plano em `catalog/planos.json`.
