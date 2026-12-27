# Catálogo dos 37 repositórios

Gerado por `node scripts/catalogo.mjs` a partir de `catalog/repertorio.json`. Auditoria de 2026-12-27. Clone sem blobs de cada repositório; leitura de README, LICENSE, skills e instaladores. Nenhum instalador externo foi executado.

Modos: **instalado** (no package.json e no render), **sob demanda** (instala só no projeto que precisar), **referência** (nada instalado nem copiado; a ideia foi reescrita em código nosso).

## Motor principal (1)

| Repositório | Modo | Licença | Último commit | Como entra no studio | Limitações |
|---|---|---|---|---|---|
| [Remotion](https://github.com/remotion-dev/remotion) | instalado | Remotion License (grátis para pessoa física e empresa de até 3 funcionários; acima disso, licença de empresa) | 2026-12-25 | Motor de todos os templates (engines/remotion). Também @remotion/three e @remotion/motion-blur na v0.2. | Licença paga se a MGLabs passar de 3 pessoas. Render depende de Chrome headless. |

## Motor complementar (3)

| Repositório | Modo | Licença | Último commit | Como entra no studio | Limitações |
|---|---|---|---|---|---|
| [HyperFrames](https://github.com/heygen-com/hyperframes) | sob-demanda | Apache-2.0 | 2026-12-26 | Motor alternativo para edição de gravações reais e para clientes onde a licença do Remotion não cobrir. engines/hyperframes/README.md. | Outro modelo de composição (HTML+GSAP); componentes nossos não rodam lá sem adaptação. |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | referencia | MIT | 2026-07-02 | Ideia de cenas como geradores sequenciais virou o Sequenciador de cenas (animations/sequencer.tsx). | Sem commits desde 07/2026; não adotado como motor. |
| [Manim Community](https://github.com/ManimCommunity/manim) | sob-demanda | MIT | 2026-12-26 | Explicações matemáticas e de algoritmos. engines/manim com exemplo de fração. | Python + LaTeX + Cairo; pesado para instalar em Windows. |

## Biblioteca auxiliar (8)

| Repositório | Modo | Licença | Último commit | Como entra no studio | Limitações |
|---|---|---|---|---|---|
| [three.js](https://github.com/mrdoob/three.js) | instalado | MIT | 2026-12-26 | Garrafa de perfume 3D (components/three/Frasco.tsx) renderizada via @remotion/three. | WebGL no render headless exige --gl=angle ou swangle; mais lento. |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | instalado | MIT | 2026-12-04 | Cena 3D declarativa dentro do ThreeCanvas do Remotion. | Animação tem que vir de useCurrentFrame, nunca de useFrame (não é determinístico no render). |
| [drei](https://github.com/pmndrs/drei) | sob-demanda | MIT | 2026-12-03 | Não instalado: o frasco usa só geometria e materiais do three. Instalar quando precisar de Environment, Text3D ou carregadores de modelo. | Vários helpers baixam HDRIs e fontes da internet em tempo de execução; no render isso precisa ser local. |
| [GSAP](https://github.com/greensock/GSAP) | sob-demanda | GSAP Standard 'no charge' license | 2026-11-03 | Usado pelo HyperFrames. No Remotion as curvas de easing nossas cobrem o mesmo papel sem depender da linha do tempo do GSAP. | Licença própria (não MIT); proíbe uso em ferramenta concorrente do Webflow. |
| [Motion (motion.dev)](https://github.com/motiondivision/motion) | referencia | MIT | 2026-12-15 | Molas com fórmula fechada no lugar do solver de Motion: usamos spring() do Remotion. Motion fica para os sites, não para o render. | Animação por tempo real; não sincroniza com o quadro do Remotion. |
| [anime.js](https://github.com/juliangarnier/anime) | referencia | MIT | 2026-12-16 | A ideia de stagger por grade virou atrasoItem/stagger em animations/easing.ts. | Linha do tempo própria; não é necessário dentro do Remotion. |
| [lottie-web](https://github.com/airbnb/lottie-web) | sob-demanda | MIT | 2024-11-19 | Para tocar um .json de Lottie que o cliente já tenha, usar @remotion/lottie (instala sob demanda). | Sem commits desde 11/2024; preferir dotLottie quando possível. |
| [gifenc](https://github.com/mattdesl/gifenc) | referencia | MIT | 2024-09-19 | GIF sai do FFmpeg (palettegen/paletteuse) em scripts/export.mjs, sem dependência JS. | Sem commits desde 09/2024. |

## Skill para agentes (12)

| Repositório | Modo | Licença | Último commit | Como entra no studio | Limitações |
|---|---|---|---|---|---|
| [Remotion Agent Skills (oficial)](https://github.com/remotion-dev/skills) | referencia | Sem arquivo de licença no repositório | 2026-12-21 | Referência da API para agentes. Nossa skill mglabs-motion-studio aponta para a documentação oficial em vez de copiar o texto. | Sem licença declarada: não copiar arquivos. |
| [GSAP Skills (oficial)](https://github.com/greensock/gsap-skills) | referencia | MIT | 2026-04-21 | Consulta quando o trabalho for HyperFrames ou animação de site; citado na matriz. | Foco em web interativa, não em vídeo. |
| [Motion.dev Animations Skill](https://github.com/199-biotechnologies/motion-dev-animations-skill) | referencia | MIT | 2026-03-30 | Catálogo de tipos de animação de interface que serviu de lista de conferência para components/ui. | Gera código de site, não vídeo; sem commits desde 03/2026. |
| [Shorts Studio Skills](https://github.com/fahniazz/claude-shorts-skills) | referencia | MIT | 2026-12-22 | Confirmou three.js dentro do Remotion para histórias 3D e legendas por palavra; nosso Captions e o formato vertical seguem esse padrão. | Pensado para canais de shorts genéricos. |
| [Product Launch Motion](https://github.com/AbubakrChan/product-launch-motion) | referencia | MIT | 2026-10-21 | URL → vídeo de lançamento: inspirou o template AppLaunch e a etapa de captura automática de scripts/produzir.mjs. | Instalação via npx skills add; não executada. |
| [claude-motion (whaleyxbt)](https://github.com/whaleyxbt/claude-motion) | referencia | MIT | 2026-11-08 | Gosto + checar os próprios quadros + motor de som: virou scripts/qa.mjs com folha de contato e scripts/som.mjs (som sintetizado nosso). | Pipeline sims/ separado; não adotado. |
| [Motion Graphics Skills (charlie947)](https://github.com/charlie947/motion-graphics-skills) | referencia | MIT | 2026-10-11 | Começar por um brand intake: nosso briefing exige marca em brands/ antes de qualquer render. | 15 skills com estilo do autor; não copiadas. |
| [Claude Remotion Skill (haidrrrry)](https://github.com/haidrrrry/claude-remotion-skill) | referencia | MIT | 2026-12-25 | Regras duras contra fade linear: nossa skill proíbe interpolação linear em entradas e exige easing da marca. | Regras genéricas; as nossas partem dos tokens de cada marca. |
| [HyperFrames Motion Reel Skill](https://github.com/Sunwood-ai-labs/hyperframes-motion-reel-skill) | referencia | MIT | 2026-09-30 | Linha do tempo batida a batida (grade b(n)): animations/beat.ts. Também lembra que HyperFrames dispensa a licença de empresa do Remotion. | Só HyperFrames. |
| [Motion Design Skills (iart-ai)](https://github.com/iart-ai/motion-design-skills) | referencia | MIT | 2026-12-08 | Fundamentos de timing, tipografia e composição: viraram a seção 'Padrões de movimento' em docs/biblioteca.md. | Conteúdo didático; sem código de render. |
| [LottieFiles Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) | referencia | MIT | 2026-11-19 | Princípios de micro-animação e logo animado aplicados no LogoReveal. | Orientado ao formato Lottie. |
| [motion-graphics (Barty-Bart)](https://github.com/Barty-Bart/motion-graphics) | referencia | MIT | 2026-10-13 | Uma skill por trabalho: o studio mantém uma skill só, mas cada etapa de scripts/ faz uma coisa. | motion-broll/scripts/setup.sh não executado. |

## Referência criativa (8)

| Repositório | Modo | Licença | Último commit | Como entra no studio | Limitações |
|---|---|---|---|---|---|
| [Konva](https://github.com/konvajs/konva) | referencia | MIT | 2026-12-24 | Não usado: o canvas 2D desenhado por função de t (padrão cth9191/animate) cobre o caso sem a árvore de objetos do Konva. | Pensado para editores interativos, não para render quadro a quadro. |
| [Two.js](https://github.com/jonobr1/two.js) | referencia | MIT | 2026-12-25 | Não usado: desenho 2D em SVG nativo no React cobre o personagem da animação narrativa. | Mais uma API de cena para manter sem ganho no render. |
| [Lenis](https://github.com/darkroomengineering/lenis) | referencia | MIT | 2026-12-23 | A rolagem suave dos sites é simulada no vídeo pelo ScrollShot com easing; Lenis fica nos sites. | Biblioteca de rolagem de página; sem papel no render. |
| [AI Motion Studio (gmidave)](https://github.com/gmidave/ai-motion-studio) | referencia | MIT | 2026-12-26 | Validou a decisão de não vendorizar dezenas de repositórios e rotear por regras: virou o seletor (scripts/selecionar.mjs). | setup/install.sh instala muita coisa global; não executado. |
| [claude-motion-design (howseen-ai)](https://github.com/howseen-ai/claude-motion-design) | referencia | MIT | 2026-10-02 | Cada quadro como função do tempo, motion blur por mistura e cortes na batida: animations/beat.ts e @remotion/motion-blur. | Pipeline HTML+Playwright+ffmpeg paralelo ao Remotion; não adotado como motor. |
| [Klik Motion-Graphics System](https://github.com/t3knobox/klik-anim-skill-creation) | referencia | Sem licença | 2026-08-07 | Gramática de câmera em 'mostradores' (zoom, pan, inclinação) inspirou animations/camera3d.tsx. Nada copiado. | Sem licença: só leitura. |
| [Awesome Motion Design Agent Skills](https://github.com/frankxai/awesome-motion-design-agent-skills) | referencia | CC0-1.0 | 2026-12-27 | Doutrina 'hierarquia estática primeiro; animar só para esclarecer'. Fonte de novas ferramentas para revisar o catálogo. | Lista curada; muda sempre. |
| [Animate (cth9191)](https://github.com/cth9191/animate) | referencia | MIT | 2026-10-05 | Três aprovações baratas antes de animar (história, look, storyboard): viraram os portões do scripts/produzir.mjs. Desenho por função de t no Narrativa2D. | Estilos dele (papel recortado etc.) não copiados. |

## Componente reutilizável (1)

| Repositório | Modo | Licença | Último commit | Como entra no studio | Limitações |
|---|---|---|---|---|---|
| [affectUI](https://github.com/flohoeller/affectui) | referencia | MIT | 2026-12-26 | Vocabulário de UI de agentes (runs, aprovações, traces) usado como checklist para components/ui (Toast, KPI, Grafico, Spotlight). Código próprio. | Componentes de app ao vivo; animação não ligada ao quadro. |

## Pipeline de produção (4)

| Repositório | Modo | Licença | Último commit | Como entra no studio | Limitações |
|---|---|---|---|---|---|
| [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | referencia | Apache-2.0 | 2026-12-24 | Fluxo capturar página real → escolher planos de uma biblioteca → montar. Virou catalog/planos.json (receitas de plano nossas) e scripts/storyboard.mjs. | Biblioteca de 150 planos é deles; não copiamos nenhum, escrevemos receitas próprias. |
| [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | referencia | AGPL-3.0 | 2026-12-24 | Só a ideia das etapas pesquisa → roteiro → recursos → edição, refletida em scripts/produzir.mjs. | AGPL: nenhum código pode entrar aqui. Instalador setup.py não executado. Depende de APIs pagas de geração. |
| [OpenFilm](https://github.com/openfilm/openfilm) | referencia | MIT | 2026-12-26 | Ideia de pessoa e agente editando o mesmo filme: storyboard em still + props JSON editáveis + revisão por folha de contato. | Editor ao vivo próprio; plugin de Blender com setup.py não executado. |
| [Herk Edit Kit](https://github.com/nateherkai/herk-edit-kit) | referencia | MIT | 2026-10-14 | Fluxo cortar silêncio → revisar erros → planejar a história → gráficos, documentado em engines/hyperframes para quando houver gravação real. | Exige footage gravado; depende de HyperFrames. |

## Sobreposições

| Repositório | Sobrepõe |
|---|---|
| Remotion | hyperframes, motion-canvas, howseen-ai/claude-motion-design |
| Remotion Agent Skills (oficial) | haidrrrry/claude-remotion-skill, t3knobox/klik-anim-skill-creation |
| HyperFrames | remotion, herk-edit-kit |
| Motion Canvas | remotion, manim |
| Manim Community | motion-canvas |
| three.js | react-three-fiber |
| React Three Fiber | three |
| drei | three |
| GSAP | motion, anime |
| GSAP Skills (oficial) | motion-dev-animations-skill |
| Motion (motion.dev) | gsap, anime |
| Motion.dev Animations Skill | gsap-skills, motion |
| anime.js | gsap, motion |
| lottie-web | lottiefiles-motion-design-skill |
| Konva | two.js |
| Two.js | konva |
| gifenc | ffmpeg |
| Lenis | gsap |
| affectUI | motion-dev-animations-skill |
| Video Shotcraft | product-launch-motion, openfilm |
| OpenMontage | openfilm, ai-motion-studio |
| OpenFilm | openmontage, video-shotcraft |
| AI Motion Studio (gmidave) | frankxai/awesome-motion-design-agent-skills |
| Shorts Studio Skills | herk-edit-kit |
| Herk Edit Kit | hyperframes, claude-shorts-skills |
| Product Launch Motion | video-shotcraft |
| claude-motion (whaleyxbt) | claude-motion-design |
| claude-motion-design (howseen-ai) | remotion, claude-motion |
| Motion Graphics Skills (charlie947) | iart-ai/motion-design-skills |
| Claude Remotion Skill (haidrrrry) | remotion-skills, klik-anim-skill-creation |
| HyperFrames Motion Reel Skill | claude-motion-design |
| Klik Motion-Graphics System | claude-remotion-skill |
| Motion Design Skills (iart-ai) | lottiefiles-motion-design-skill |
| LottieFiles Motion Design Skill | motion-design-skills, lottie-web |
| Awesome Motion Design Agent Skills | ai-motion-studio |
| motion-graphics (Barty-Bart) | herk-edit-kit |
| Animate (cth9191) | openfilm |

## Ferramentas de base

- [FFmpeg](https://github.com/FFmpeg/FFmpeg) (LGPL-2.1+ (GPL em algumas builds)): Binário do sistema: WebM, GIF, pôster, QA, mixagem de áudio.
- [Playwright](https://github.com/microsoft/playwright) (Apache-2.0): playwright-core para capturar sites (capture/capture.mjs).
- [postprocessing (pmndrs)](https://github.com/pmndrs/postprocessing) (Zlib): Bloom, profundidade de campo, tom de filme e vinheta no 3D (components/three/Efeitos.tsx). Exige three abaixo de 0.188.
- [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) (MIT): Camada React do postprocessing dentro do ThreeCanvas.
