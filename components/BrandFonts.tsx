import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import type {Brand} from '../brands';

/** Carrega as fontes locais da marca antes do primeiro quadro (render determinístico). */
export const useBrandFonts = (brand: Brand) => {
  const [handle] = useState(() => delayRender(`fontes ${brand.id}`));
  useEffect(() => {
    const jobs = Object.values(brand.fontes)
      .filter((f) => f.arquivo)
      .map((f) => {
        const face = new FontFace(f.familia, `url(${staticFile(f.arquivo as string)})`, {style: f.estilo ?? 'normal', weight: '100 900'});
        return face.load().then((ff) => document.fonts.add(ff));
      });
    Promise.all(jobs)
      .catch((e) => console.error('Fonte não carregou', e))
      .finally(() => continueRender(handle));
  }, [brand, handle]);
};

export const familia = (brand: Brand, papel: 'corpo' | 'titulo' | 'mono' | 'enfase') => {
  const f = brand.fontes[papel] ?? brand.fontes.titulo;
  const fallback = papel === 'titulo' || papel === 'enfase' ? 'Georgia, serif' : papel === 'mono' ? 'ui-monospace, monospace' : 'system-ui, sans-serif';
  return `"${f.familia}", ${fallback}`;
};
