# HyperFrames (sob demanda)

HyperFrames (HeyGen, Apache-2.0, muito ativo) renderiza HTML/CSS/GSAP em MP4 determinístico e traz skills para Claude Code e Codex.
Aqui ele é complemento, não núcleo: o núcleo é o Remotion, para não manter dois sistemas de template.

## Quando vale chamar

- Editar uma gravação sua: cortar silêncio e erros, legendar, montar B-roll (o Herk Edit Kit, MIT, é construído em cima dele).
- Recriar rapidamente um vídeo de referência para estudar o ritmo (`/reverse-any-video`), sem copiar a identidade dele.
- Uma cena que já existe pronta em HTML/GSAP num site e precisa virar vídeo sem portar para React.

## Como usar sem poluir o estúdio

1. Crie a pasta em `projects/<projeto>/hyperframes/` e rode `npx hyperframes init` lá dentro (Node 22.19+, FFmpeg, Chrome).
2. Renderize lá e copie o MP4 final para `renders/<projeto>/`.
3. Não instale as skills dele globalmente: `npx skills add heygen-com/hyperframes` só dentro dessa pasta, quando precisar.

O estúdio HyperFrames hospedado e o conector da HeyGen usam créditos pagos. Não use sem o Miguel autorizar.
