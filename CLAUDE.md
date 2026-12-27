# MGLabs Motion Studio

Leia `AGENTS.md`: as regras valem igualmente para o Claude Code.

- A skill do projeto está em `.claude/skills/mglabs-motion-studio/SKILL.md` (gerada de `skills/`).
- Use subagentes em paralelo quando renderizar ou revisar vários vídeos ao mesmo tempo, cada um com um projeto.
- Ao terminar um vídeo, registre em `projects/<projeto>/NOTAS.md` o que foi decidido e o que ficou `[CONFIRMAR]`.
- Ao aprender algo que vale para os próximos vídeos (um ajuste de layout, uma curva que ficou melhor), atualize o componente, a receita em `catalog/planos.json` ou a skill, não só o projeto.
