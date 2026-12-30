/** Formatos de saída. Adicione aqui e todos os templates ganham a variante. */
export const FORMATOS = {
  vertical: {width: 1080, height: 1920, uso: 'Stories, Reels, Shorts, TikTok'},
  retrato: {width: 1080, height: 1350, uso: 'Feed 4:5 (Instagram, Facebook, Meta Ads)'},
  quadrado: {width: 1080, height: 1080, uso: 'Feed, anúncios'},
  horizontal: {width: 1920, height: 1080, uso: 'YouTube, LinkedIn, site, apresentação'},
} as const;
export type Formato = keyof typeof FORMATOS;
export const FPS = 30;

/** Família de layout: só 9:16 (ou mais alto) é "vertical"; 4:5 é feed e usa o layout "quadrado". */
export const classificar = (w: number, h: number): 'vertical' | 'quadrado' | 'horizontal' =>
  h > w * 1.5 ? 'vertical' : w > h * 1.2 ? 'horizontal' : 'quadrado';
