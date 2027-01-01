import mglabs from './mglabs.json';
import salvaeh from './salvaeh.json';
import vida from './vida-em-rascunho.json';
import adv from './adv-controller.json';
import belocorp from './belocorp-adriana.json';
import orvalho from './demo-orvalho.json';

export type Bezier = [number, number, number, number];

export type Brand = {
  id: string;
  nome: string;
  cores: {
    fundo: string; superficie: string; texto: string; secundario: string;
    primaria: string; primaria2: string; destaque: string; fio: string;
    escuro: string; noEscuro: string;
  };
  fontes: Record<'corpo' | 'titulo' | 'mono', {familia: string; arquivo: string | null; estilo?: string; licenca: string}> & {
    /** Itálica de cartaz para títulos em movimento, quando a do título confunde letras (na EB Garamond o h vira b). */
    enfase?: {familia: string; arquivo: string | null; estilo?: string; licenca: string};
  };
  movimento: {ritmo: number[]; entrada: number[]; flip: number[]; atrasoPorItemMs: number; saidaMs: number[]};
  textura: string;
  logo: string | null;
  marca: string | null;
  assinatura: string;
  regras: string[];
};

export const BRANDS: Record<string, Brand> = {
  mglabs: mglabs as Brand,
  salvaeh: salvaeh as Brand,
  'vida-em-rascunho': vida as Brand,
  'adv-controller': adv as Brand,
  'belocorp-adriana': belocorp as Brand,
  'demo-orvalho': orvalho as Brand,
};

export const getBrand = (id: string): Brand => {
  const b = BRANDS[id];
  if (!b) throw new Error(`Marca desconhecida: ${id}. Crie brands/${id}.json.`);
  return b;
};
