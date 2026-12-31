# salvaeh no X

Anúncio de 32 s, 1920×1080, 60 qps, para o perfil do Miguel no X.

## Decidido

- **Ideia:** a mesma busca aparece duas vezes. Sem o app, "aquele site de fazer diagrama" não acha nada; depois de guardar o link, o Salve AI acha.
- **Abertura:** é a arte do post que o Miguel mandou, com movimento. O primeiro quadro já tem marca, título e mascote. O fecho volta à mesma bolha.
- **Referência:** só ritmo e linguagem (cor por cena, palavras lançadas, corte na batida). Nenhuma cena, marca ou personagem foi copiado.
- **Mascote:** traçado do arquivo oficial com `scripts/vetorizar.py`, sem redesenho.
- **Itálica:** DM Serif Display no lugar da EB Garamond, porque o h itálico da Garamond parece b ("acha" virava "acba").
- **Interface:** recriada a partir do código do app, com os textos reais do campo de colar, dos filtros e do Salve AI.
- **Som:** trilha e efeitos sintetizados. O arquivo para publicar é o `-social.mp4`, em -14 LUFS.

- **Fecho:** "Em breve", sem link nem "Comece grátis", a pedido do Miguel. Para voltar, preencha `fecho.cta` e `fecho.url` em `props.json`.

## Exemplos ilustrativos

- Excalidraw, Remotion, tldr-pages e Lazygit são projetos reais no GitHub, usados como exemplo de link salvo. Não há parceria.
- Os títulos de tutoriais e artigos e o post "Salva esse repo" são inventados. As capas são desenhos nossos.
- A resposta do Salve AI foi escrita para o anúncio, no formato que o app usa.

## [CONFIRMAR] antes de publicar

- A nota do projeto no Notion pede para não divulgar antes da revisão dos dados legais e do teste. O fecho "Em breve" não leva ninguém ao cadastro, mas o anúncio já mostra o app.
- Se links do GitHub caem mesmo em "Software" em produção (a regra está no código).

## Refazer

```bash
SALVAEH_REPO=/caminho/do/salvaeh node scripts/privados.mjs salvaeh
python3 scripts/vetorizar.py assets/private/salvaeh/simbolo-principal.png assets/private/salvaeh/mascote.json
node scripts/produzir.mjs projects/salvaeh-x --sem-portoes
```
