# Auditoria das ferramentas externas

A v0.2 auditou os 37 repositórios pedidos; o resultado completo e classificado está em [catalogo.md](catalogo.md) (gerado de `catalog/repertorio.json`). A tabela abaixo é a auditoria da v0.1, mantida como histórico.

## v0.3 · acabamento (27/12/2026)

- **Instalado:** `@react-three/postprocessing` 3.2.2 (MIT) e `postprocessing` 6.39.6 (Zlib), com as dependências `maath` (MIT) e `n8ao` (CC0). Nenhum tem script de instalação.
- **Rebaixado:** `three` de 0.188 para 0.187.0, porque o `postprocessing` aceita só `three` abaixo de 0.188. `@types/three` acompanhou.
- **Achado no render:** o compositor de pós-produção sai opaco; a luz do palco do `ProductStage` passou a ser somada por cima (modo `opaco`).

## v0.2 · 37 repositórios (27/12/2026)

- **Método:** clone sem blobs de cada repositório; leitura de README, LICENSE, `package.json`, skills e scripts de instalação. Nenhum instalador foi executado.
- **Instaladores encontrados e não executados:** `setup/install.sh` (gmidave/ai-motion-studio), `setup.py` (OpenMontage), `plugins/blender/setup.py` (openfilm), `motion-broll/scripts/setup.sh` (Barty-Bart/motion-graphics). Vários pedem `npx skills add`, que instala skills globais: não executado.
- **Licenças que limitam:** OpenMontage é AGPL-3.0 (nenhum código pode entrar aqui); klik-anim-skill-creation não tem licença e remotion-dev/skills não tem arquivo de licença (só leitura); GSAP tem licença própria; Remotion exige licença de empresa acima de 3 pessoas.
- **Parados:** Motion Canvas (07/2026), lottie-web (11/2024), gifenc (09/2024), motion-dev-animations-skill (03/2026).
- **Instalado na v0.2:** `@remotion/three`, `@remotion/motion-blur`, `@remotion/bundler` (mesma versão do Remotion), `three`, `@react-three/fiber`, `@types/three` (dev). Todos MIT ou licença Remotion. drei ficou de fora: vários helpers baixam HDRI e fontes da internet no render.
- **Inacessível:** nenhum repositório ficou inacessível; os metadados pela API do GitHub foram negados para repositórios não anexados, então licença e datas foram lidas dos próprios clones.
- **Limitação real encontrada no render:** `transmission` do material físico do three sai opaco no Chrome headless; o vidro do frasco usa reflexo aditivo.

## v0.1 · 17 ferramentas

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

- Nenhuma dependência roda `postinstall` próprio do estúdio. As instaladas: `remotion`, `@remotion/cli`, `@remotion/renderer`, `@remotion/bundler`, `@remotion/zod-types`, `@remotion/three`, `@remotion/motion-blur`, `three`, `@react-three/fiber`, `react`, `react-dom`, `zod`, `playwright-core`, mais `typescript` e tipos para desenvolvimento.
- O repositório é público. Material de repositórios privados vai para `assets/private/` e textos não publicados para `projects/privado/`, ambos no `.gitignore`; um teste falha se algo desses caminhos for versionado.
- Áudio: trilhas e efeitos são sintetizados por `scripts/som.mjs`, sem amostras de terceiros.
- A captura só lê páginas públicas ou servidas localmente. Não faz login, não envia formulários e não altera código de produção.
- Chaves (ElevenLabs etc.) nunca entram no repositório; `.env` está no `.gitignore`.
