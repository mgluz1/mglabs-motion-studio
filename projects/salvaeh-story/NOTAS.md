# salvaeh no story

Anúncio de 36 s, 1080×1920, 60 qps, para story. Público geral. Cabe em um story só.

## Decidido

- **Base:** o vídeo do X (`projects/salvaeh-x`), aprovado pelo Miguel. Mesma música, mesma batida e mesmos efeitos; cenas redesenhadas em pé (`templates/StoryAdesivo.tsx`).
- **Público:** saiu a linguagem de dev (repo, Ctrl+V, SKILL.md). Entraram receita, filme, série, livro e compra.
- **Ideia:** a mesma busca aparece duas vezes. "Aquele pudim na air fryer" não acha nada sem o app; depois de guardar, o Salve AI acha.
- **Gesto:** colar pelo toque em "Colar", como no celular.
- **Área segura:** texto entre y 240 e y 1620. Fora disso só enfeite, porque os botões do aplicativo cobrem.
- **Capas:** do acervo enviado pelo Miguel. Ficaram de fora escudos de futebol e capas de artistas, para não sugerir apoio de clube ou cantor.
- **Mascote sem bolha:** na abertura e no fecho ele fica solto e maior, a pedido do Miguel (`semBolha`).
- **Fecho:** "Em 2027" e "Me siga para não perder o lançamento.", igual ao do X.

## Exemplos ilustrativos

- Os itens mostrados são exemplos de coisas salvas. Não há parceria com nenhuma das obras, lojas ou sites.
- A resposta do Salve AI foi escrita para o anúncio, no formato que o app usa.

## [CONFIRMAR] antes de publicar

- Direitos das capas e fotos: o próprio acervo diz que é referência privada e não libera uso comercial. Lista em `licencas.md`.
- Licença da música (a mesma pendência do vídeo do X).

## Refazer

```bash
# capas do acervo em assets/private/salvaeh/acervo; música mixada em assets/audio/gerado/salvaeh-x.wav
node scripts/render.mjs StoryAdesivo projects/salvaeh-story/props.json --formatos vertical --crf 16
node scripts/export.mjs renders/salvaeh-story/StoryAdesivo-vertical.mp4 social
```
