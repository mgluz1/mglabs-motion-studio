import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, Easing, spring, Img, staticFile} from 'remotion';
import type {Brand} from '../brands';
import {familia} from './BrandFonts';

/**
 * Revelação de logo em duas formas:
 *  - texto (wordmark): contorno desenhado letra a letra, depois preenchimento;
 *  - imagem (logo do cliente em PNG/SVG): máscara circular que abre + leve escala de mola.
 */
export const LogoReveal: React.FC<{brand: Brand; texto?: string; imagem?: string; tamanho: number; start?: number; cor?: string}> = ({
  brand, texto, imagem, tamanho, start = 0, cor,
}) => {
  const frame = useCurrentFrame() - start;
  const {fps} = useVideoConfig();
  const c = cor ?? brand.cores.texto;
  if (imagem) {
    const abre = interpolate(frame, [0, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.35, 1)});
    const s = spring({frame, fps, config: {damping: 13, stiffness: 120}});
    return <Img src={staticFile(imagem)} style={{height: tamanho, clipPath: `circle(${abre * 75}% at 50% 50%)`, transform: `scale(${0.85 + s * 0.15})`}} />;
  }
  const t = texto ?? brand.nome;
  const desenho = interpolate(frame, [0, 34], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.2, 1)});
  const preenche = interpolate(frame, [24, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const largura = tamanho * t.length * 0.62;
  return (
    <svg width={largura} height={tamanho * 1.3} viewBox={`0 0 ${largura} ${tamanho * 1.3}`} style={{overflow: 'visible'}}>
      <text x="50%" y={tamanho} textAnchor="middle" fontFamily={familia(brand, 'titulo')} fontStyle={brand.fontes.titulo.estilo ?? 'normal'} fontSize={tamanho}
        fill={c} fillOpacity={preenche} stroke={c} strokeWidth={tamanho * 0.012} strokeDasharray={tamanho * 6} strokeDashoffset={tamanho * 6 * (1 - desenho)}>
        {t}
      </text>
    </svg>
  );
};
