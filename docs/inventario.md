# Fase 1 · Inventário do que já existe (27/12/2026)

Onde procurei: os 36 repositórios de `mgluz1` no GitHub (busca de código e clones de `vidaemrascunho`, `mglabs`, `roadmap-mglabs`, `manim`),
as skills da conta Claude, as sessões e conversas anteriores, a memória e o Notion.

## Reaproveitado no estúdio

| Recurso | Onde está | Como entrou |
|---|---|---|
| Identidade da MGLabs | `mglabs/style.css` (`:root`), `public/fontes`, `public/logo-mglabs.png` | `brands/mglabs.json`, fontes OFL em `assets/fonts/mglabs`, logo em `assets/brands/mglabs` |
| DNA MGLabs | Notion: "DNA MGLabs — identidade existente e direção autoral" | Regras de movimento: reveal por item com ~60 ms, grade pontilhada e halo discretos, sombra dura nos cartões |
| Identidade do Vida em Rascunho | `vidaemrascunho/brand/identidade/IDENTIDADE.md`, `engine/biblioteca/estilos/rabisco/GUIA.md` | `brands/vida-em-rascunho.json` |
| Componente Tremor (Remotion) | Conversa "Canal de animação estilo YouTube" (19/12) | `animations/tremor.tsx` |
| Paleta e fontes do Salvaeh | Carrossel de lançamento (13/12) | `brands/salvaeh.json`, marcado para conferir no repositório |
| Tokens do painel-halftone | Skill `painel-halftone` aplicada ao Adv Controller | `brands/adv-controller.json`, marcado para conferir |
| Capturas de clientes | `mglabs/public/projetos/capturas` (HM2, João Castro, Moraes Luz, Morais Neto, Controller) | Prontas para templates de portfólio; o estúdio também gera capturas novas com `capture/` |
| Fluxo de carrossel e checagem visual | Skill `carrossel-premium` (render com Playwright, contraste) | Mesma régua de revisão em `scripts/qa.mjs` |

## Preservado onde está (não copiado)

| Recurso | Motivo |
|---|---|
| Kit "Desmontando o Vídeo" em `vidaemrascunho/engine` (Three.js + mp4-muxer + Playwright, 8 estilos, ~810 efeitos, 30 trilhas, ferramentas Python) | É material de curso comprado. O próprio repositório diz que a origem dos áudios está a conferir. Usado pela ponte `engines/vida-em-rascunho`. Atende o Vida em Rascunho e o Além do Olympus. |
| Skills `roteiro-viral-musica`, `clean-pdf-vida`, `carrossel-premium`, `site-premium-animado`, `kit-premium`, `unvibe` | Continuam donas dos próprios fluxos. O estúdio aponta para elas na skill. |
| Biblioteca "MGLabs — Biblioteca de Design & Desenvolvimento" no Notion (catálogo de movimento com 10 receitas, componentes com 14 receitas) | Fonte de consulta. O conector do Notion desta sessão só me deu trechos, não o texto inteiro das receitas. |

## Não encontrado

- **MGLib** com esse nome. O `mglabs/PLAN.md` (13/12) cita "os anexos MGLib e Site premium animado": era um anexo de conversa.
  O mais provável é que seja a biblioteca do Notion acima ou a pasta local `docs\MGLabs\Componentes` (C02 a C14) do seu Windows,
  que uma conversa de outubro leu. Nenhuma das duas está num repositório.
- **Skill `mglabs-motion-studio`**: não está entre as skills da conta, nem em nenhum repositório, nem nas sessões. A versão inicial foi
  escrita aqui em `skills/mglabs-motion-studio/`.
- **Projeto em Remotion ou HyperFrames**: nenhum repositório usa. `mgluz1/manim` só tem um README ("site pro manim").
- **Edit de moto**: só há o plano na memória (trecho de 00:26 a 01:12, intervenção em 00:43), sem arquivos.
