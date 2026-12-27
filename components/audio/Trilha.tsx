import React from 'react';
import {Audio, staticFile, interpolate, useVideoConfig} from 'remotion';

/**
 * Trilha com entrada e saída em fade. Por padrão use os arquivos gerados por scripts/som.mjs
 * (assets/audio/gerado/, fora do git). Música de terceiros só com licença registrada no projeto.
 */
export const Trilha: React.FC<{src: string; volume?: number; fadeIn?: number; fadeOut?: number}> = ({src, volume = 0.8, fadeIn = 10, fadeOut = 24}) => {
  const {durationInFrames} = useVideoConfig();
  return (
    <Audio src={staticFile(src)} volume={(f) => volume * interpolate(f, [0, fadeIn, durationInFrames - fadeOut, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  );
};
