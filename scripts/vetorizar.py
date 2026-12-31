#!/usr/bin/env python3
"""
Vetoriza um símbolo chapado (PNG de cor única sobre fundo claro) em camadas SVG para animar:
corpo (silhueta cheia), dobras/partes soltas e recortes internos (olhos, boca).
Não redesenha: só traça o contorno do arquivo oficial da marca.

Uso: python3 scripts/vetorizar.py <símbolo.png> <saida.json>
Requer: pip install pillow numpy potracer
A saída vai para assets/private/<marca>/ quando o símbolo vier de repositório privado.
"""
import json, sys
import numpy as np
from PIL import Image
import potrace

entrada, saida = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(entrada).convert('RGB')).astype(int)
fundo = im[4, 4]
massa = np.abs(im - fundo).sum(axis=2) > 200

def caminho(curva):
    p = lambda q: f'{q.x:.1f} {q.y:.1f}'
    d = [f'M{p(curva.start_point)}']
    for s in curva.segments:
        d.append(f'L{p(s.c)}L{p(s.end_point)}' if s.is_corner else f'C{p(s.c1)} {p(s.c2)} {p(s.end_point)}')
    return ''.join(d) + 'Z'

def caixa(curva):
    pts = [curva.start_point] + [s.end_point for s in curva.segments]
    xs, ys = [p.x for p in pts], [p.y for p in pts]
    return [round(v, 1) for v in (min(xs), min(ys), max(xs), max(ys))]

curvas = [{'d': caminho(c), 'caixa': caixa(c)} for c in potrace.Bitmap(massa).trace(turdsize=200, alphamax=1.1, opttolerance=0.6)]
# A primeira curva pode ser a moldura da imagem: fica de fora.
curvas = [c for c in curvas if c['caixa'][0] > 2 and c['caixa'][1] > 2]
area = lambda c: (c['caixa'][2] - c['caixa'][0]) * (c['caixa'][3] - c['caixa'][1])
curvas.sort(key=area, reverse=True)
json.dump({'largura': im.shape[1], 'altura': im.shape[0], 'camadas': curvas}, open(saida, 'w'))
for i, c in enumerate(curvas): print(i, c['caixa'], len(c['d']))
