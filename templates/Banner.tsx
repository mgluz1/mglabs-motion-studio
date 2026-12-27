import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {z} from 'zod';
import {getBrand} from '../brands';
import {useBrandFonts, familia} from '../components/BrandFonts';
import {BrandBackground} from '../components/BrandBackground';
import {Label} from '../components/Label';

export const bannerSchema = z.object({
  marca: z.string(),
  rotulo: z.string(),
  titulo: z.string().describe('*asteriscos* marcam o destaque'),
  subtitulo: z.string(),
  quadros: z.array(z.string()).max(3).describe('imagens em assets/: vertical, quadrado, horizontal'),
});
export type BannerProps = z.infer<typeof bannerSchema>;

/** Banner estático (README, capas). Renderize com `npx remotion still`. */
export const Banner: React.FC<BannerProps> = (p) => {
  const brand = getBrand(p.marca);
  useBrandFonts(brand);
  const partes = p.titulo.split(/(\*[^*]+\*)/).filter(Boolean);
  const alturas = [256, 150, 150];
  const larguras = [144, 150, 267];
  return (
    <AbsoluteFill>
      <BrandBackground brand={brand} />
      <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', padding: '0 64px', gap: 44}}>
        <div style={{flex: 1}}>
          <Label brand={brand} tamanho={15}>{p.rotulo}</Label>
          <div style={{height: 2, width: 64, background: brand.cores.primaria, margin: '14px 0 18px'}} />
          <div style={{fontFamily: familia(brand, 'corpo'), fontSize: 46, lineHeight: 1.04, letterSpacing: '-0.035em', fontWeight: 500, color: brand.cores.texto}}>
            {partes.map((t, i) =>
              t.startsWith('*') ? (
                <span key={i} style={{fontFamily: familia(brand, 'titulo'), fontStyle: 'italic', fontWeight: 400, color: brand.cores.primaria2}}>{t.slice(1, -1)}</span>
              ) : (
                <span key={i}>{t}</span>
              ),
            )}
          </div>
          <div style={{fontFamily: familia(brand, 'corpo'), fontSize: 18, lineHeight: 1.45, color: brand.cores.secundario, marginTop: 16, maxWidth: 600}}>{p.subtitulo}</div>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 18}}>
          {p.quadros.map((q, i) => (
            <div key={q} style={{width: larguras[i], height: alturas[i], borderRadius: 14, overflow: 'hidden', border: `1px solid ${brand.cores.fio}`, boxShadow: `5px 5px 0 0 ${brand.cores.primaria}`, background: brand.cores.superficie}}>
              <Img src={staticFile(q)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
