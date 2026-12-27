# Fase 1 · Auditoria das ferramentas externas (27/12/2026)

Licença lida no arquivo do próprio repositório; "último commit" é a data do commit mais recente do ramo padrão.

| Ferramenta | Licença | Último commit | Decisão |
|---|---|---|---|
| Remotion | Remotion License: grátis para pessoa física e empresas com até 3 funcionários; acima disso, licença de empresa paga | 25/12/2026 | **Núcleo.** Rever a licença se a MGLabs passar de 3 pessoas. Não revender um derivado do Remotion. |
| Remotion Skills | sem arquivo de licença na raiz | 21/12/2026 | Ler como referência (boas práticas, legendas). Não copiar texto para a nossa skill. |
| HyperFrames | Apache-2.0 | 26/12/2026 | Complemento sob demanda (edição de gravação, remake). O estúdio e o conector hospedados usam créditos pagos. |
| Motion Canvas | MIT | 02/07/2026 | Não instalar: sobrepõe o Remotion e está parado há meses. |
| Manim Community | MIT | 26/12/2026 | Sob demanda para matemática e explicativos. |
| Motion | MIT | 15/12/2026 | Fora do render (anima por tempo real, não por quadro). Referência para portar movimentos dos sites. |
| Anime.js | MIT | 16/12/2026 | Mesmo caso do Motion. Não instalar. |
| GSAP | licença própria "Standard no-charge" (gratuita, inclusive plugins, com restrições a produtos concorrentes da Webflow) | 03/11/2026 | Permitido dentro do Remotion com linha do tempo pausada e posicionada por quadro, para reaproveitar animação de site. |
| Lottie Web | MIT | 19/11/2024 | Usar via `@remotion/lottie` só para arquivos Lottie prontos. Manutenção lenta. |
| Three.js | MIT | 26/12/2026 | Via `@remotion/three` quando houver 3D. Já é o motor do kit do Vida em Rascunho. |
| Konva | MIT | 24/12/2026 | Não instalar: SVG e canvas do React cobrem. |
| Two.js | MIT | 25/12/2026 | Não instalar: mesmo motivo. |
| Affect UI | MIT (75 itens grátis; há plano Pro pago) | 26/12/2026 | Referência para interfaces de agentes em vídeos de SaaS. Instalar componente por componente só se um vídeo pedir. |
| Herk Edit Kit | MIT | 14/10/2026 | Referência para editar gravações com HyperFrames. Não copiar os 406 cartões dele para a nossa identidade. |
| Playwright | Apache-2.0 | 26/12/2026 | **Instalado** (`playwright-core`) para captura. |
| FFmpeg | LGPL/GPL conforme a compilação | 26/12/2026 | Usado como programa externo para exportar WebM, GIF e pôster. Não embutir binário GPL em nada que for distribuído. |
| gifenc | MIT | 19/09/2024 | Não instalar: o FFmpeg com paleta própria já gera GIF bom. |

## Segurança

- Nenhuma dependência roda `postinstall` próprio do estúdio. As instaladas: `remotion`, `@remotion/cli`, `@remotion/renderer`, `@remotion/zod-types`, `react`, `react-dom`, `zod`, `playwright-core`, mais `typescript` e tipos para desenvolvimento.
- A captura só lê páginas públicas ou servidas localmente. Não faz login, não envia formulários e não altera código de produção.
- Chaves (ElevenLabs etc.) nunca entram no repositório; `.env` está no `.gitignore`.
