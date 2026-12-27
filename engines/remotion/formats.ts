/** Formatos de saída. Adicione aqui e todos os templates ganham a variante. */
export const FORMATOS = {
  vertical: {width: 1080, height: 1920, uso: 'Stories, Reels, Shorts, TikTok'},
  quadrado: {width: 1080, height: 1080, uso: 'Feed, anúncios'},
  horizontal: {width: 1920, height: 1080, uso: 'YouTube, LinkedIn, site, apresentação'},
} as const;
export type Formato = keyof typeof FORMATOS;
export const FPS = 30;
