import {useVideoConfig} from 'remotion';

/** Medidas comuns: u = 1 unidade proporcional (1080 px de lado menor = 1). */
export const useLayout = () => {
  const {width: w, height: h, fps, durationInFrames} = useVideoConfig();
  const vertical = h > w * 1.2;
  const horizontal = w > h * 1.2;
  const quadrado = !vertical && !horizontal;
  const u = Math.min(w, h) / 1080;
  return {w, h, fps, durationInFrames, vertical, horizontal, quadrado, u};
};
