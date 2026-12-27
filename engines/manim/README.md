# Manim (sob demanda)

Manim Community (MIT, ativo) para animações matemáticas e explicativas. Não é instalado por padrão.

## Instalar (uma vez, por máquina)

- macOS: `brew install py3cairo ffmpeg pango pkg-config` e depois `pip install manim`
- Windows: `winget install Python.Python.3.12` e depois `pip install manim` (o FFmpeg precisa estar no PATH)
- Nuvem/Linux: `apt install libcairo2-dev libpango1.0-dev ffmpeg` e `pip install manim`

## Usar no estúdio

1. Escreva a cena em `projects/<projeto>/manim/<cena>.py` (exemplo em `exemplo_fracao.py`).
2. Renderize com fundo transparente: `manim -qh --transparent --format=mov exemplo_fracao.py Fracao`
3. Copie o `.mov` para `assets/projects/<projeto>/` e use com `<OffthreadVideo transparent>` num template do Remotion.

Use as cores e fontes de `brands/<marca>.json`; não use o azul padrão do Manim.
