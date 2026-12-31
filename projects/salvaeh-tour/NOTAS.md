# Tour do site do salvaeh

Vídeo de 62 s, 1920×1080, 60 qps.

## Decidido

- **Ideia:** o endereço digitado vira a janela do site e, no fim, a janela volta a ser o endereço.
- **Interface real:** tudo dentro da janela é a página rodando, gravada quadro a quadro com `capture/tour.mjs`. O cursor é desenhado por cima, na posição exata dos cliques gravados.
- **Percurso:** topo (colar um link de exemplo), cartões entrando no celular, Salvar, Estudos e Compras, Organizar, Salve AI, Pastas, Lembrar, Fixaeh, Instalar, Planos, versão de celular e chamada final.
- **Fora do vídeo:** perguntas frequentes e rodapé.
- **Fundo:** acompanha a cor de cada seção; nas seções escuras, a janela se funde com o fundo.
- **Som:** mesmo instrumental dos outros vídeos, de 56,214 s em diante. A virada cai quando o site abre (batida 8), a música esvazia enquanto o Salve AI procura (72) e volta na chamada final (136).

## Diferença em relação ao site

- A máscara que anima os títulos (`revealTitles`, em `gsap.ts`) corta a parte de baixo de q, p, g e j. O roteiro injeta um CSS que evita o corte só na gravação (`estilo` em `roteiro.json`).

- Conferido em 31/12/2026: a página no ar e a gravada têm o mesmo texto e as mesmas alturas de seção.

## [CONFIRMAR] antes de publicar

- Licença da música.
- O site diz "Começar grátis" e mostra preços; os outros vídeos dizem "Em 2027".

## Refazer

```bash
# no repositório do salvaeh: npm run build && npm start (porta 3210)
node capture/tour.mjs http://localhost:3210/ projects/salvaeh-tour/roteiro.json
node scripts/render.mjs TourSite projects/salvaeh-tour/props.json --formatos horizontal --crf 16
node scripts/export.mjs renders/salvaeh-tour/TourSite-horizontal.mp4 social
```
