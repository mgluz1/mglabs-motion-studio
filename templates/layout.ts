import {useVideoConfig} from 'remotion';
import {classificar} from '../engines/remotion/formats';

/** Medidas comuns: u = 1 unidade proporcional (1080 px de lado menor = 1). */
export const useLayout = () => {
  const {width: w, height: h, fps, durationInFrames} = useVideoConfig();
  const familia = classificar(w, h);
  const vertical = familia === 'vertical';
  const horizontal = familia === 'horizontal';
  const quadrado = familia === 'quadrado';
  const u = Math.min(w, h) / 1080;
  return {w, h, fps, durationInFrames, vertical, horizontal, quadrado, u};
};
