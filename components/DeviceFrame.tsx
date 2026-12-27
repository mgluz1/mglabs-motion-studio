import React from 'react';
import type {Brand} from '../brands';

/**
 * Molduras desenhadas em CSS (sem imagens de aparelhos de terceiros).
 * Ajuste a largura; a altura segue a proporção do aparelho.
 */
export const Laptop: React.FC<{largura: number; brand: Brand; children: React.ReactNode}> = ({largura, brand, children}) => {
  const tela = largura * 0.86;
  const alturaTela = tela * (10 / 16);
  return (
    <div style={{width: largura, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: tela + 24, padding: 12, background: '#111312', borderRadius: 18, boxShadow: '0 40px 80px -30px rgba(0,0,0,.45)'}}>
        <div style={{position: 'relative', width: tela, height: alturaTela, overflow: 'hidden', borderRadius: 6, background: brand.cores.superficie}}>
          {children}
        </div>
      </div>
      <div style={{width: largura, height: largura * 0.028, background: 'linear-gradient(#d9dbd6,#a9aca6)', borderRadius: '0 0 14px 14px'}} />
    </div>
  );
};

export const Phone: React.FC<{largura: number; brand: Brand; children: React.ReactNode}> = ({largura, brand, children}) => {
  const altura = largura * (19.5 / 9);
  const borda = largura * 0.045;
  return (
    <div style={{width: largura, height: altura, padding: borda, background: '#111312', borderRadius: largura * 0.16, boxShadow: '0 40px 80px -28px rgba(0,0,0,.5)'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: largura * 0.12, background: brand.cores.superficie}}>
        {children}
        <div style={{position: 'absolute', top: borda * 0.7, left: '50%', transform: 'translateX(-50%)', width: largura * 0.3, height: largura * 0.085, borderRadius: 99, background: '#111312'}} />
      </div>
    </div>
  );
};

export const BrowserWindow: React.FC<{largura: number; altura: number; brand: Brand; url?: string; children: React.ReactNode}> = ({
  largura, altura, brand, url, children,
}) => (
  <div style={{width: largura, height: altura, borderRadius: 16, overflow: 'hidden', background: brand.cores.superficie, boxShadow: '0 30px 70px -30px rgba(0,0,0,.4)', border: `1px solid ${brand.cores.fio}`}}>
    <div style={{height: 44, display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px', background: '#efeee8', borderBottom: `1px solid ${brand.cores.fio}`}}>
      {['#e06c5a', '#e3b341', '#58b368'].map((c) => <span key={c} style={{width: 12, height: 12, borderRadius: 99, background: c}} />)}
      {url && <span style={{marginLeft: 16, flex: 1, height: 26, borderRadius: 8, background: '#fff', fontFamily: 'ui-monospace, monospace', fontSize: 14, lineHeight: '26px', padding: '0 12px', color: '#555'}}>{url}</span>}
    </div>
    <div style={{position: 'relative', width: '100%', height: altura - 44, overflow: 'hidden'}}>{children}</div>
  </div>
);

/** Tablet em CSS (proporção 4:3, retrato ou paisagem). */
export const Tablet: React.FC<{largura: number; brand: Brand; paisagem?: boolean; children: React.ReactNode}> = ({largura, brand, paisagem = false, children}) => {
  const altura = paisagem ? largura * 0.75 : largura * 1.33;
  const borda = largura * 0.035;
  return (
    <div style={{width: largura, height: altura, padding: borda, background: '#111312', borderRadius: largura * 0.06, boxShadow: '0 40px 80px -28px rgba(0,0,0,.5)'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: largura * 0.03, background: brand.cores.superficie}}>{children}</div>
    </div>
  );
};
