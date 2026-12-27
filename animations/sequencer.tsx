import React from 'react';
import {Sequence} from 'remotion';

/**
 * Sequenciador de cenas: cada cena tem duração e sobreposição com a anterior.
 * Evita somar quadros à mão em cada template (ideia de cenas em ordem do Motion Canvas, em React).
 */
export type Cena = {id: string; dur: number; sobrepoe?: number; render: (dur: number) => React.ReactNode};

export const inicios = (cenas: Cena[]) => {
  const r: number[] = [];
  let t = 0;
  cenas.forEach((c, i) => {
    t -= i === 0 ? 0 : c.sobrepoe ?? 0;
    r.push(t);
    t += c.dur;
  });
  return r;
};

export const duracaoTotal = (cenas: Cena[]) => {
  const s = inicios(cenas);
  return s.length ? s[s.length - 1] + cenas[cenas.length - 1].dur : 0;
};

export const Sequenciador: React.FC<{cenas: Cena[]}> = ({cenas}) => {
  const s = inicios(cenas);
  return (
    <>
      {cenas.map((c, i) => (
        <Sequence key={c.id} name={c.id} from={s[i]} durationInFrames={c.dur}>
          {c.render(c.dur)}
        </Sequence>
      ))}
    </>
  );
};
