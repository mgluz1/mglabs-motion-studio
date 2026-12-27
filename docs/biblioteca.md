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
| `borrao.tsx` | `Borrado` | Motion blur de câmera real (amostras entre quadros), ligado só nas janelas de movimento rápido. `Transicao` já usa nas transições chicote, zoom e diagonal |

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
| `Acabamento.tsx` | `Acabamento` | Correção de cor e lente por marca: contraste, saturação, temperatura, vinheta, grão, vazamento de luz, aberração cromática. Todos os templates passam por ele |
| `three/Efeitos.tsx` | `Efeitos3D` | Bloom, profundidade de campo, tom de filme (ACES) e vinheta na cena 3D |

## Templates (`templates/`)

| Template | Duração | Uso | Exemplo |
|---|---|---|---|
| `SiteShowcase` | 16 s | Site, landing page, portfólio | `projects/exemplo-mglabs` |
| `SitePremium` | 16 s | Case de site com órbita 3D, celular e destaques | `projects/case-hm2` |
| `AppLaunch` | 36 batidas (18 s a 120 BPM) | Lançamento de app, sincronizado com a música | `projects/exemplo-app` |
| `SaasDemo` | 2,8 s + 4,4 s por passo + 3,2 s | Demo de SaaS com clique, foco, zoom e notificação | `projects/demo-controller` |
| `ProdutoCinematico` | 18 s | Comercial de produto físico em 3D | `projects/teste-perfume` |
| `Narrativa2D` | soma dos planos | História em rabisco, planos parados, corte seco | `projects/teste-narrativa` |
| `KineticTeaser` | 1,8 s por frase + 2,5 s | Frases, teaser, manifesto | `projects/exemplo-mglabs` |
| `LogoReveal` | 3,2 s | Vinheta de abertura ou fecho | `projects/exemplo-logo` |
| `Banner` (still) | imagem | Banner de README e capas | `projects/readme` |

Cada template existe em `-vertical`, `-quadrado` e `-horizontal`.

## Som (`scripts/som.mjs`, `scripts/lib/sintese.mjs`)

Trilhas e efeitos sintetizados em Node, sem amostras de terceiros, com semente (o mesmo comando gera o mesmo arquivo).

- Estilos: `pulso` (app e promo), `cinematico` (produto), `suave` (site e SaaS), `rascunho` (narrativa, piano).
- Efeitos: `whoosh`, `impacto`, `riser`, `clique`, `pop`, `brilho`, marcados em segundos: `--sfx "whoosh@2.7,impacto@11"`.
- Saída em `assets/audio/gerado/` (fora do git). Música de terceiros só com licença registrada em `projects/<p>/licencas.md`.

## Acabamento por marca

Cada `brands/<marca>.json` tem um bloco `acabamento` (contraste, saturação, brilho, temperatura, vinheta, grão, luz, aberração). Em marca de fundo claro, vinheta fraca (até 0,1): em branco ela vira sujeira. Marca escura e de luxo aguenta vinheta, grão e luz quente mais fortes.

## Padrões de movimento

- Hierarquia parada primeiro: o quadro tem que funcionar congelado. Anime só para esclarecer.
- Entradas com a curva `entrada` da marca; saídas mais rápidas que entradas.
- Movimento rápido sempre com motion blur (`Borrado`); sem ele, o corte parece de apresentação de slides.
- Um destaque de cor por vídeo. Texto com contraste de 4,5:1.
- Cortes na batida em vídeo com música (`beat.ts`); planos parados e corte seco no Vida em Rascunho.
- Receitas de plano em `catalog/planos.json`.
