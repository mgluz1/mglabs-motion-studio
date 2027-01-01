---
name: mglabs-motion-studio
description: Produz vídeos profissionais por código no MGLabs Motion Studio (Remotion, Three.js, Manim, HyperFrames e o kit do Vida em Rascunho): promos de app, site e SaaS, comerciais de produto em 3D, demos de funcionalidade, lançamentos, motion graphics, tipografia cinética, Reels, Shorts e anúncios, histórias animadas 2D, vinhetas de logo e lotes de vídeos. Use sempre que o Miguel pedir um vídeo, motion, animação, comercial, demo, vídeo de portfólio ou transformar uma URL, repositório, prints, imagens de produto, roteiro, ideia ou vídeo de referência em vídeo, mesmo sem citar a skill.
---

# MGLabs Motion Studio

Fábrica audiovisual por código. Repositório público `mglabs-motion-studio`. Fala e textos em português do Brasil.

Padrão de qualidade, papéis e publicidade: `docs/diretrizes.md`. Leia antes de dirigir uma peça.

## Fluxo

Briefing → pesquisa → direção criativa → roteiro → storyboard → seleção de ferramentas → implementação → prévia → render → revisão → exportação.

1. **Briefing** em `projects/<p>/briefing.json`: objetivo, público, onde publica (define o formato), duração, chamada, marca, entradas (URL, repositório, prints, imagens, roteiro, ideia, vídeo de referência). Pergunte só o que faltar. Modelo: `projects/case-hm2/briefing.json`.
2. **Seleção:** `node scripts/selecionar.mjs projects/<p>/briefing.json` devolve motor, template, componentes, referências do catálogo dos 37 repositórios e avisos (licença, custo, 3D). Detalhe em `docs/matriz-de-decisao.md`.
3. **Pesquisa e captura:** `node capture/capture.mjs <url> <slug>`. Sem acesso à URL, sirva o repositório localmente. Nunca altere o código de produção. Para gravar animações e rolagem, use `node capture/tour.mjs <url> <roteiro.json>` (relógio controlado, 60 qps sem engasgo; modelo em `projects/salvaeh-tour/roteiro.json`). Confira antes com `--quadros <batidas>`. Material de repositório privado: `scripts/privados.mjs` (vai para `assets/private/`, fora do git).
4. **Direção criativa:** marca em `brands/<marca>.json` (crie a partir da fonte real se não existir). Escolha planos em `catalog/planos.json` e veja em `docs/referencias.md` os princípios tirados das referências do Miguel. Plano com "a criar" exige construir o componente antes.
5. **Roteiro:** os textos vão em `projects/<p>/props.json`. Todo texto vem do site, do cliente ou do Miguel; o que faltar vira `[CONFIRMAR]`. Texto não publicado de cliente ou do canal fica em `projects/privado/`.
6. **Storyboard:** `node scripts/storyboard.mjs <Template-formato> <props>` gera a folha de stills. Mostre ao Miguel antes do render final (portão de aprovação).
7. **Trilha:** `node scripts/som.mjs` gera música e efeitos sintetizados, sincronizados em segundos. Voz e música licenciada só com autorização.
8. **Render e lote:** `node scripts/produzir.mjs projects/<p> [...]` faz tudo, com variações e vários projetos de uma vez. Ou `scripts/render.mjs` direto.
9. **Revisão visual (obrigatória):** `node scripts/qa.mjs <video.mp4>` e **olhe** a folha de contato e o último quadro. Primeiro quadro com conteúdo, texto legível no celular, contraste, nada cortado, sincronia com a batida, final completo. Só diga que está pronto depois de ver.
10. **Exportar:** `node scripts/export.mjs <video.mp4> webm,gif,poster,social`. Para rede, entregue o `-social.mp4` (volume em -14 LUFS).

## Templates

| Template | Uso | Props principais |
|---|---|---|
| `AppLaunch` | Lançamento de app, na batida (36 batidas) | `gancho` (3), `titulo`, `subtitulo`, `tipos`, `itens` (capas), `recursos`, `fecho`, `cta`, `bpm`, `trilha` |
| `AnuncioAdesivo` | Anúncio de app 16:9 a 60 qps (só `-horizontal`), com mascote vivo | `gancho`, `dor`, `perda`, `virada`, `colar`, `tipos`, `perguntar`, `desfile` (4), `fecho`, `itens` |
| `StoryAdesivo` | O mesmo anúncio em 9:16 (só `-vertical`), para story e Reels | as mesmas; `itens[].imagem` e `aspecto` para capas reais, `cenas` e `marcas` para encaixar numa música |
| `SitePremium` | Case de site com órbita 3D | `cliente`, `categoria`, `desafio`, `solucao`, `capturaPagina`, `alturaPagina`, `capturaCelular`, `destaques` |
| `SaasDemo` | Demo de SaaS: clique, foco, zoom, notificação | `produto`, `desafio`, `passos` (captura, clique e foco em fração 0..1), `aviso` |
| `ProdutoCinematico` | Comercial de produto físico em 3D | `nome`, `linhas`, `assinatura`, `aviso`, `corLiquido`, `corTampa` |
| `Narrativa2D` | História em rabisco, planos parados | `planos` (plano, seg, texto, fala, poses) |
| `TourSite` | Tour de site real com rolagem, cliques e câmera (só 16:9) | `endereco` (sem link divulgado, use uma frase do site com `barra` e `fecho`), `tomadas`, `camera`, `fundos`; antes, grave com `capture/tour.mjs` e um `roteiro.json` |
| `TourNarrado` | Explicação de site ou app com narração, legenda e etapas (16:9 e 9:16) | `voz`, `legendas` (tempos por palavra), `camera`, `etapas`, `conversa`, `lista`, `fotoNaPagina` |
| `SiteShowcase` | Site simples em 16 s | `titulo`, `capturaDesktop`, `capturaMobile`, `destaques`, `chamada` |
| `KineticTeaser` | Frases e teaser | `frases`, `fecho` |
| `LogoReveal` | Vinheta de logo | `texto` ou `imagem`, `assinatura` |

Composições: `<Template>-vertical` (9:16), `-retrato` (4:5), `-quadrado` (1:1), `-horizontal` (16:9). Peças soltas em `docs/biblioteca.md`.

## Qualidade

- Movimento com intenção: curvas e atrasos da marca, uma ideia por cena; nunca entrada linear.
- Cada cena nasce de um elemento da anterior, um elemento guia o olhar do início ao fim e as durações variam (rajada, depois pausa).
- Com narração: grave a voz primeiro, tire o tempo de cada palavra e prenda cliques, câmera e legenda a esses tempos. Transcreva o arquivo de áudio à parte para conferir números. Legenda de até 46 caracteres, em uma linha.
- Story de site: regrave na versão de celular (`celular: true`, 390x520, escala 3) com toque, em vez de recortar o horizontal. Passou de 60 s, entregue também em partes, cortando no silêncio da fala.
- Gravação de site de cliente: `somenteLeitura: true` no roteiro, para não enviar formulário nem abrir link externo. Confira se o site no ar é igual ao repositório.
- Sem tremor: flutuação contínua sempre em `transform` (em `left/top` o navegador arredonda para pixel inteiro e a peça anda em degraus), e nada de pulso seco de batida em peça grande; use `suave()` de `useBatida` ou um toque com mola.
- Com música, corte na batida (`animations/beat.ts`). No Vida em Rascunho, câmera parada e corte seco.
- Interface real dos produtos; molduras de aparelho em CSS.
- Sem cara de IA: nada de gradiente roxo genérico, emoji decorativo, texto de enchimento ou partícula sem motivo.
- Uma cor de destaque por vídeo; contraste mínimo 4,5:1.
- Render determinístico: tudo depende de `useCurrentFrame()`; aleatório só com semente (`animations/random.ts`). No 3D, nada de `useFrame`.
- 3D: `REMOTION_GL=angle`. O vidro é feito por reflexo aditivo, porque a transmissão do three não funciona no render headless.

## Regras que não mudam

- Repositório público: confira o que vai para o git. Branch + PR; merge só com o Miguel.
- Não publique, não envie a clientes e não gaste créditos sem pedido.
- Não execute instaladores de repositórios externos sem revisão.
- Respeite licenças de código, imagem, fonte e áudio; registre a origem.
- Não copie identidade visual de terceiros nem de referências; use `brands/`. Marca fictícia leva aviso na tela.
- Remotion é grátis para pessoa física e empresa de até 3 funcionários. Avise se a MGLabs crescer além disso (alternativa: HyperFrames).

## Skills irmãs

`roteiro-viral-musica` (roteiros do Vida em Rascunho), `carrossel-premium` (carrosséis), `site-premium-animado` e `kit-premium` (sites), `unvibe` (anti-cara-de-IA), `clean-pdf-vida` (PDF do canal).
