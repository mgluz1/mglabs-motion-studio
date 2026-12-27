---
name: mglabs-motion-studio
description: Produz vídeos profissionais por código no MGLabs Motion Studio (Remotion, Manim, HyperFrames e o kit do Vida em Rascunho): Stories, Reels, Shorts, anúncios, apresentação de sites, apps e SaaS, lançamentos, demonstrações, tipografia cinética e lotes de vídeos. Use sempre que o Miguel pedir um vídeo, motion, animação para redes, vídeo de portfólio, vídeo de lançamento ou transformar uma URL, repositório, roteiro ou ideia em vídeo, mesmo sem citar a skill.
---

# MGLabs Motion Studio

Fábrica de vídeos por código. Repositório: `mglabs-motion-studio`. Fala e textos em português do Brasil.

## Antes de começar

1. Leia `docs/matriz-de-decisao.md` e escolha **um** motor para o vídeo.
2. Leia a marca em `brands/<marca>.json`. Se não existir, crie a partir do site real (passo 2 abaixo). Respeite `regras`.
3. Se for Vida em Rascunho ou Além do Olympus, o episódio é feito no kit (`engines/vida-em-rascunho/README.md`), não aqui.

## Fluxo

1. **Briefing curto:** objetivo, público, onde vai ser publicado (define o formato), duração, chamada final, marca. Pergunte só o que faltar.
2. **Captura:** `node capture/capture.mjs <url> <slug>` gera telas desktop e mobile e `captura.json` com variáveis CSS, fontes e cores usadas. Sem acesso à URL, sirva o repositório do site localmente e capture `http://127.0.0.1:<porta>/`. Nunca altere o código de produção do site.
3. **Roteiro e storyboard:** escreva as cenas (o que aparece, texto na tela, tempo) e mostre ao Miguel antes de renderizar a versão final. Todo texto vem do site, do cliente ou do Miguel. Nada inventado: preço, número, depoimento ou data sem fonte vira `[CONFIRMAR]`.
4. **Props:** crie `projects/<projeto>/<video>.props.json` e `job.json` (veja `projects/exemplo-mglabs/`).
5. **Prévia:** `npm run studio` abre o Remotion Studio para ajustar props ao vivo.
6. **Render:** `node scripts/render.mjs <Template> <props> --formatos vertical,quadrado,horizontal`, ou o lote `node scripts/batch.mjs projects/<projeto>/job.json`.
7. **Exportar:** `node scripts/export.mjs <video.mp4> webm,gif,poster`.
8. **Revisão visual (obrigatória):** `node scripts/qa.mjs <video.mp4>` e **olhe** a folha de contato e o último quadro. Confira: primeiro quadro com conteúdo, texto legível no celular, contraste do destaque no fundo escuro, nada cortado nas bordas, final completo antes do corte. Só diga que está pronto depois de ver.

## Templates

| Template | Duração | Props principais |
|---|---|---|
| `SiteShowcase` | 16 s | `marca`, `rotulo`, `titulo` (com `*destaque*`), `url`, `capturaDesktop`, `capturaMobile`, `alturaDesktop`, `alturaMobile` (de `captura.json`), `destaques` (até 3), `chamada` |
| `KineticTeaser` | 1,8 s por frase + 2,5 s | `marca`, `rotulo`, `frases` (1 a 5), `fecho` |

Composições: `<Template>-vertical`, `-quadrado`, `-horizontal`.

## Qualidade

- Movimento com intenção: curvas e atrasos da marca (`animations/easing.ts`), uma ideia por cena, nada de bounce genérico.
- Interface real dos produtos; molduras de aparelho desenhadas em CSS, sem imagens de aparelhos de terceiros.
- Sem cara de IA: nada de gradiente roxo genérico, emojis decorativos, texto de enchimento ou partículas sem motivo.
- Uma mudança forte de cor por vídeo; contraste mínimo 4,5:1 no texto.
- Render determinístico: tudo depende de `useCurrentFrame()`; nada de `Math.random()`, `setTimeout` ou animação CSS por tempo real.

## Regras que não mudam

- Não publique, não envie a clientes e não faça push sem pedido do Miguel.
- Narração (ElevenLabs), música gerada e qualquer serviço que gaste créditos só com autorização.
- Música e efeitos só com licença registrada em `references/`.
- Não copie identidade visual de referências; use `brands/`.
- Remotion é grátis para pessoa física e empresa de até 3 funcionários. Avise se a MGLabs crescer além disso.

## Skills irmãs

`roteiro-viral-musica` (roteiros do Vida em Rascunho), `carrossel-premium` (carrosséis estáticos), `site-premium-animado` e `kit-premium` (sites), `unvibe` (anti-cara-de-IA), `clean-pdf-vida` (PDF do canal).
