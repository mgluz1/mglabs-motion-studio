import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CameraMotionBlur} from '@remotion/motion-blur';

/**
 * Motion blur de câmera (amostras entre quadros), ligado só nas janelas de movimento rápido.
 * Fora da janela o filho é desenhado uma vez, então o custo de render só cresce onde o borrão aparece.
 * A árvore é a mesma dentro e fora da janela (samples muda, o componente não), para nada remontar.
 */
export const Borrado: React.FC<{janelas: [number, number][]; amostras?: number; obturador?: number; children: React.ReactNode}> = ({
  janelas, amostras = 8, obturador = 240, children,
}) => {
  const frame = useCurrentFrame();
  const ativo = janelas.some(([a, b]) => frame >= a && frame <= b);
  return (
    <CameraMotionBlur samples={ativo ? amostras : 1} shutterAngle={ativo ? obturador : 0}>
      {children}
    </CameraMotionBlur>
  );
};
