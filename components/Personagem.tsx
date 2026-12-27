import React from 'react';

/**
 * Personagem de rabisco desenhado em SVG por nós (traço preto, cachecol azul), no espírito do
 * Vida em Rascunho: contorno simples, poucos detalhes, uma cor de destaque. Envolva com <Tremor>.
 * Coordenadas num quadro 400×600 (sentado no banco, de frente).
 */
export type Pose = 'celular' | 'olhando' | 'surpreso' | 'maos' | 'cabisbaixo' | 'erguido';

export const Personagem: React.FC<{pose: Pose; versao?: 'jovem' | 'velho'; azul: string; tinta?: string; papel?: string; espelhar?: boolean; olhar?: number}> = ({
  pose, versao = 'jovem', azul, tinta = '#000', papel = '#f8f1e1', espelhar = false, olhar = 0,
}) => {
  const st = {stroke: tinta, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const baixa = pose === 'maos' || pose === 'cabisbaixo' || pose === 'celular';
  const cabY = baixa ? 168 : 150;
  const inclina = pose === 'cabisbaixo' ? 10 : pose === 'maos' ? 6 : 0;
  const olhoY = cabY + (baixa ? 10 : 0);
  const olhoX = olhar * 10;
  const velho = versao === 'velho';
  return (
    <svg viewBox="0 0 400 600" width="100%" height="100%" style={{overflow: 'visible', transform: espelhar ? 'scaleX(-1)' : undefined}}>
      {/* pernas sentadas, de frente: coxas encurtadas e canelas descendo */}
      <path d="M172 400 L166 455 L170 548 M224 400 L230 455 L226 548" fill="none" {...st} />
      <path d="M150 552 L176 552 M220 552 L246 552" fill="none" {...st} />
      {/* tronco */}
      <path d="M140 235 Q130 320 150 405 L245 405 Q262 320 252 235 Z" fill={papel} {...st} />
      {/* braços conforme a pose */}
      {pose === 'celular' && <><path d="M146 260 Q130 340 205 345 M248 262 Q268 335 222 345" fill="none" {...st} /><rect x="198" y="318" width="34" height="52" rx="6" fill={papel} {...st} /></>}
      {pose === 'olhando' && <path d="M146 260 Q128 350 175 395 M248 262 Q268 350 225 395" fill="none" {...st} />}
      {pose === 'surpreso' && <><path d="M146 260 Q110 300 120 340 M248 262 Q290 300 282 338" fill="none" {...st} /><circle cx="120" cy="348" r="9" fill={papel} {...st} /><circle cx="282" cy="346" r="9" fill={papel} {...st} /></>}
      {pose === 'maos' && <><path d="M146 260 Q140 330 182 318 M248 262 Q258 330 218 318" fill="none" {...st} /><path d="M168 312 Q182 300 196 314 M204 314 Q218 300 232 312" fill="none" {...st} /></>}
      {(pose === 'cabisbaixo' || pose === 'erguido') && <path d="M146 260 Q128 350 175 395 M248 262 Q268 350 225 395" fill="none" {...st} />}
      {/* cabeça */}
      <g transform={`rotate(${inclina} 198 ${cabY})`}>
        <ellipse cx="198" cy={cabY} rx="56" ry="60" fill={papel} {...st} />
        {/* topete */}
        <path d={`M180 ${cabY - 58} Q170 ${cabY - 92} 205 ${cabY - 96} Q190 ${cabY - 80} 214 ${cabY - 62}`} fill={papel} {...st} />
        {velho && <path d={`M152 ${cabY + 22} q10 30 46 36 q36 -6 46 -36`} fill="none" {...st} strokeDasharray="3 11" />}
        {velho && <path d={`M165 ${cabY - 24} l18 -3 M213 ${cabY - 27} l18 3`} fill="none" {...st} strokeWidth={5} />}
        {/* olhos */}
        {pose === 'surpreso' ? (
          <><circle cx={176 + olhoX} cy={olhoY - 4} r="9" fill={papel} {...st} strokeWidth={5} /><circle cx={220 + olhoX} cy={olhoY - 4} r="9" fill={papel} {...st} strokeWidth={5} /></>
        ) : (
          <><circle cx={178 + olhoX} cy={olhoY} r="5.5" fill={tinta} /><circle cx={218 + olhoX} cy={olhoY} r="5.5" fill={tinta} /></>
        )}
        {pose === 'surpreso' && <ellipse cx="198" cy={cabY + 32} rx="9" ry="12" fill="none" {...st} strokeWidth={5} />}
        {pose === 'erguido' && <path d={`M186 ${cabY + 30} q12 6 24 0`} fill="none" {...st} strokeWidth={5} />}
      </g>
      {/* cachecol azul (única cor) */}
      <path d="M146 214 Q198 246 252 214 L256 236 Q198 270 142 236 Z" fill={azul} {...st} />
      <path d={velho ? 'M228 240 L238 330 L212 334 L210 246' : 'M226 240 L242 318 L216 322 L208 246'} fill={azul} {...st} />
    </svg>
  );
};

/** Banco de praça em traço. */
export const Banco: React.FC<{largura: number; tinta?: string}> = ({largura, tinta = '#000'}) => (
  <svg viewBox="0 0 1000 260" width={largura} style={{overflow: 'visible'}}>
    <g stroke={tinta} strokeWidth={7} strokeLinecap="round" fill="none">
      <path d="M40 60 L960 60 M40 100 L960 100 M30 140 L970 140" />
      <path d="M90 140 L80 250 M910 140 L920 250 M120 60 L120 140 M880 60 L880 140" />
    </g>
  </svg>
);
