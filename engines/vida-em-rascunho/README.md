# Vida em Rascunho e Além do Olympus (motor preservado)

Os episódios continuam no motor do kit "Desmontando o Vídeo" (Three.js + mp4-muxer + Playwright, com narração ElevenLabs),
que fica em `engine/` do repositório `mgluz1/vidaemrascunho`. **O código do kit não foi copiado para cá**: é material de curso
comprado, e o próprio repositório registra que os direitos de redistribuição dos áudios ainda estão a conferir
(`engine/LICENCAS-E-ORIGENS-A-CONFERIR.txt`).

## O que o Motion Studio faz por esses canais

- Usa `brands/vida-em-rascunho.json` (azul `#1557e6`, rabisco tremido, corte seco) para peças **fora** do episódio: chamadas,
  vinhetas de abertura, cortes para Shorts com legenda, miniaturas animadas.
- Tem o componente `animations/tremor.tsx` (o tremor que o Miguel escreveu para o canal) para animar desenhos do elenco no Remotion.
- Deixa o roteiro na skill `roteiro-viral-musica` e o PDF na `clean-pdf-vida`.

## Rodar um episódio a partir daqui

```bash
# caminho do kit na sua máquina
export VIDA_KIT="$HOME/projetos/vidaemrascunho/engine"
node engines/vida-em-rascunho/episodio.mjs "Meus Videos/daqui-a-dez-anos"
```

O script só chama `conferir.py` e `fazer_tudo.py` do próprio kit. Ele nunca chama `narrar.py` nem `verificar.py`, que gastam
créditos ou instalam pacotes: esses continuam exigindo autorização do Miguel.
