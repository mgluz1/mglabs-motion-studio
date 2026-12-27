# Fases

| Fase | Estado em 27/12/2026 | O que foi feito ou falta |
|---|---|---|
| v0.1 · Levantamento, arquitetura, motores, captura, skill, lote | feita | `docs/inventario.md`, `docs/arquitetura.md`, `SiteShowcase`, `KineticTeaser`, `Banner` |
| v0.2 · Fase 1: análise dos 37 repositórios | feita | `catalog/repertorio.json`, `docs/catalogo.md`, `docs/auditoria.md` |
| v0.2 · Fase 2: seleção automática | feita | `scripts/selecionar.mjs` (briefing → motor, template, peças, referências, avisos) |
| v0.2 · Fase 3: biblioteca | feita (v2) | Texto, batida, aleatório, câmera 3D, transições, sequenciador, UI, partículas, palco, logo, personagem, 3D, trilha sintetizada; 6 templates novos |
| v0.2 · Fase 4: fluxo de produção | feita (v1) | `scripts/produzir.mjs` com portões, variações e vários projetos; `storyboard.mjs`; `privados.mjs` |
| v0.2 · Fase 5: conhecimento no projeto | feita | AGENTS, CLAUDE, skill, matriz, biblioteca, arquitetura, catálogo |
| v0.3 · Acabamento cinematográfico | feita | Motion blur real nas transições e entradas, bloom e profundidade de campo no 3D, acabamento de cor por marca nos 8 templates; perfume e app refeitos e comparados com a v0.2 |
| v0.2 · Fase 6: 5 vídeos experimentais | feita | App (Salvaeh), site (HM2), produto 3D (perfume fictício), SaaS (Controller), narrativa 2D (Vida em Rascunho), revisados por folha de contato |

## Próximos passos sugeridos

1. Gravar interação real como vídeo (próxima da lista de prioridades) (rolagem e cliques no navegador) para demos mais longas que capturas paradas.
2. Modelos 3D de produtos reais (GLB do cliente) no `ProdutoCinematico`, com carregador local.
3. Voz: ligar narração só com autorização e legenda sincronizada por `Captions`.
4. Lottie e HyperFrames quando o primeiro pedido real precisar.
5. Rodar os 5 testes nos formatos quadrado e horizontal e ajustar o que o vertical não mostrou.
