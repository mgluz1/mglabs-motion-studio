# Exemplo: a fração (x² − 9)/(x − 3) simplifica para x + 3 (ideia do protótipo do Professor Manin).
# manim -qh --transparent --format=mov exemplo_fracao.py Fracao
from manim import Scene, MathTex, Cross, Write, TransformMatchingTex, Create, FadeOut, config

PETROLEO = "#10372f"
SALVIA = "#bdd0c1"
config.background_opacity = 0

class Fracao(Scene):
    def construct(self):
        a = MathTex(r"\frac{x^2-9}{x-3}", color=PETROLEO).scale(2)
        b = MathTex(r"\frac{(x+3)(x-3)}{x-3}", color=PETROLEO).scale(2)
        c = MathTex(r"x+3", color=PETROLEO).scale(2.4)
        self.play(Write(a))
        self.play(TransformMatchingTex(a, b))
        cortes = [Cross(b[0][6:11], stroke_color=SALVIA), Cross(b[0][12:], stroke_color=SALVIA)]
        self.play(*[Create(x) for x in cortes])
        self.play(FadeOut(*cortes), TransformMatchingTex(b, c))
        self.wait(0.6)
