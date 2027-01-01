# salvaeh no X

Anúncio de 36 s, 1920×1080, 60 qps, para o perfil do Miguel no X.

## Decidido

- **Ideia:** a mesma busca aparece duas vezes. Sem o app, "aquele site de fazer diagrama" não acha nada; depois de guardar o link, o Salve AI acha.
- **Abertura:** é a arte do post que o Miguel mandou, com movimento. O primeiro quadro já tem marca, título e mascote. O fecho volta à mesma bolha.
- **Referência:** só ritmo e linguagem (cor por cena, palavras lançadas, corte na batida). Nenhuma cena, marca ou personagem foi copiado.
- **Mascote:** traçado do arquivo oficial com `scripts/vetorizar.py`, sem redesenho.
- **Itálica:** DM Serif Display no lugar da EB Garamond, porque o h itálico da Garamond parece b ("acha" virava "acba").
- **Interface:** recriada a partir do código do app, com os textos reais do campo de colar, dos filtros e do Salve AI.
- **Som:** instrumental enviado pelo Miguel (ver `licencas.md`), trecho de 49,637 s a 85,8 s, a 145,97 BPM. O logo entra na virada da música (batida 24) e o vídeo acaba onde ela esvazia. Efeitos bem baixos por cima. Tempos por cena em `cenas` e `marcas` no `props.json`.

- **Bolha:** a pedido do Miguel (parecia tremer). Ela se amassava de uma vez a cada batida (4,7 px em um quadro) e flutuava em `left/top`, que anda em degraus. Agora é uma membrana: ondula devagar, reage aos adesivos com uma onda que se dissipa e flutua em `transform`, sem pulso de batida.
- **Fecho:** selo "Em 2027" e "Me siga para não perder o lançamento.", sem link, a pedido do Miguel. Textos em `fecho.cta` e `fecho.apoio`.

## Exemplos ilustrativos

- Excalidraw, Remotion, tldr-pages e Lazygit são projetos reais no GitHub, usados como exemplo de link salvo. Não há parceria.
- Os títulos de tutoriais e artigos e o post "Salva esse repo" são inventados. As capas são desenhos nossos.
- A resposta do Salve AI foi escrita para o anúncio, no formato que o app usa.

## [CONFIRMAR] antes de publicar

- Licença da música. Sem ela, o X pode silenciar ou remover o vídeo.
- A nota do projeto no Notion pede para não divulgar antes da revisão dos dados legais e do teste. O fecho não leva ninguém ao cadastro, mas o anúncio já mostra o app.
- Se links do GitHub caem mesmo em "Software" em produção (a regra está no código).

## Refazer

```bash
SALVAEH_REPO=/caminho/do/salvaeh node scripts/privados.mjs salvaeh
python3 scripts/vetorizar.py assets/private/salvaeh/simbolo-principal.png assets/private/salvaeh/mascote.json
# música em assets/private/salvaeh/beat.mp3; mix em assets/audio/gerado/salvaeh-x.wav
# efeitos sozinhos: node scripts/som.mjs --estilo nenhum --sfx "..."
node scripts/render.mjs AnuncioAdesivo projects/salvaeh-x/props.json --formatos horizontal --crf 16
node scripts/export.mjs renders/salvaeh-x/AnuncioAdesivo-horizontal.mp4 social
```
