import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Ambiente} from '../components/three/Ambiente';
import {Efeitos3D} from '../components/three/Efeitos';
import {z} from 'zod';
import {Acabamento} from '../components/Acabamento';
import {getBrand} from '../brands';
import {useBrandFonts, familia} from '../components/BrandFonts';
import {ProductStage} from '../components/ProductStage';
import {Particulas} from '../components/Particulas';
import {Frasco} from '../components/three/Frasco';
import {LightSweep, Transicao} from '../animations/transitions';
import {SplitChars} from '../animations/text';
import {Trilha} from '../components/audio/Trilha';
import {useLayout} from './layout';

export const produtoCinematicoSchema = z.object({
  marca: z.string(),
  nome: z.string(),
  linhas: z.array(z.string()).min(1).max(3),
  assinatura: z.string(),
  aviso: z.string().optional(),
  corLiquido: z.string(),
  corTampa: z.string(),
  trilha: z.string().optional(),
});
export type ProdutoCinematicoProps = z.infer<typeof produtoCinematicoSchema>;

// 70 BPM ≈ 25,7 quadros por batida a 30 fps; cenas em múltiplos de 2 batidas (~51 quadros).
export const PRODUTO_FRAMES = 540;
const C = {abre: 0, giro: 90, nome: 210, linhas: 330, fim: 450};

const ease = Easing.bezier(0.33, 0, 0.15, 1);

const Cena3D: React.FC<{w: number; h: number; corLiquido: string; corTampa: string; giro: [number, number]; dolly: [number, number]; y?: number; dur: number}> = ({
  w, h, corLiquido, corTampa, giro, dolly, y = 0, dur,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const rot = giro[0] + (giro[1] - giro[0]) * p;
  const z = dolly[0] + (dolly[1] - dolly[0]) * p;
  // Mantém o produto do mesmo tamanho em qualquer formato: no vertical, o campo horizontal é que fica fixo.
  const aspecto = w / h;
  const fov = aspecto >= 1 ? 30 : (2 * Math.atan(Math.tan((15 * Math.PI) / 180) / aspecto) * 180) / Math.PI;
  return (
    <ThreeCanvas width={w} height={h} camera={{fov, position: [0, 0.3, z]}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <Ambiente />
      <ambientLight intensity={0.25} />
      <spotLight position={[4, 6, 4]} angle={0.5} penumbra={0.8} intensity={180} color="#ffe9c4" />
      <spotLight position={[-5, 2, -3]} angle={0.6} penumbra={1} intensity={90} color="#c9a86a" />
      <pointLight position={[0, -2, 3]} intensity={6} color="#fff6e6" />
      <group position={[0, y, 0]}>
        <Frasco rotY={rot} corLiquido={corLiquido} corTampa={corTampa} />
      </group>
      <Efeitos3D foco={z} />
    </ThreeCanvas>
  );
};

export const ProdutoCinematico: React.FC<ProdutoCinematicoProps> = (props) => {
  const brand = getBrand(props.marca);
  useBrandFonts(brand);
  const {w, h, vertical, horizontal, u} = useLayout();
  const ouro = brand.cores.primaria2;
  const titulo = familia(brand, 'titulo');
  const corpo = familia(brand, 'corpo');
  const fundoPalco = `radial-gradient(ellipse at 50% 40%, #241f18 0%, ${brand.cores.fundo} 70%)`;
  const ladoProduto = horizontal ? {left: -w * 0.18} : {};

  return (
    <Acabamento brand={brand}>
      <AbsoluteFill style={{background: brand.cores.fundo}}>
        {props.trilha && <Trilha src={props.trilha} volume={0.9} fadeOut={40} />}

        {/* 1. Escuro: um fio de luz desenha a silhueta */}
        <Sequence from={C.abre} durationInFrames={C.giro - C.abre + 14}>
          <Transicao saida="luz" fim={C.giro - C.abre + 14} dur={18} cor={ouro}>
            <ProductStage opaco fundo={brand.cores.fundo} luz={ouro} reflexo={false}>
              <AbsoluteFill style={{filter: 'brightness(0.38) contrast(1.6)'}}>
                <Cena3D w={w} h={h} corLiquido={props.corLiquido} corTampa={props.corTampa} giro={[-1.4, -0.6]} dolly={[4.6, 3.6]} y={-1.1} dur={104} />
              </AbsoluteFill>
              <LightSweep start={8} dur={70} cor={`${ouro}`} largura={6} angulo={80} />
            </ProductStage>
          </Transicao>
        </Sequence>

        {/* 2. Giro completo em dolly, poeira dourada */}
        <Sequence from={C.giro} durationInFrames={C.nome - C.giro + 10}>
          <ProductStage opaco fundo={fundoPalco} luz={ouro}>
            <Cena3D w={w} h={h} corLiquido={props.corLiquido} corTampa={props.corTampa} giro={[-0.6, Math.PI * 1.2]} dolly={[11, 8.6]} y={-0.4} dur={130} />
          </ProductStage>
          <Particulas tipo="poeira" quantidade={90} cor={ouro} semente={4} />
          <LightSweep start={70} dur={40} cor="rgba(255,240,210,0.35)" />
        </Sequence>

        {/* 3. Nome do produto */}
        <Sequence from={C.nome} durationInFrames={C.linhas - C.nome + 10}>
          <ProductStage opaco fundo={fundoPalco} luz={ouro} horizonte={vertical ? 0.6 : 0.68}>
            <AbsoluteFill style={ladoProduto}>
              <Cena3D w={w} h={h} corLiquido={props.corLiquido} corTampa={props.corTampa} giro={[Math.PI * 1.2, Math.PI * 1.55]} dolly={[9.2, 9.8]} y={vertical ? 0.55 : -0.3} dur={130} />
            </AbsoluteFill>
          </ProductStage>
          <AbsoluteFill style={{justifyContent: vertical ? 'flex-end' : 'center', alignItems: horizontal ? 'flex-end' : 'center', padding: vertical ? `0 0 ${h * 0.16}px` : `0 ${w * 0.1}px`}}>
            <div style={{fontFamily: titulo, fontStyle: 'italic', fontSize: (vertical ? 150 : 130) * u, color: brand.cores.texto, letterSpacing: '-0.01em', lineHeight: 1}}>
              <SplitChars texto={props.nome} start={8} porLetra={2.2} />
            </div>
          </AbsoluteFill>
          <Particulas tipo="bokeh" quantidade={14} cor={ouro} semente={9} opacidade={0.8} />
        </Sequence>

        {/* 4. Linhas de conceito, uma por vez, sobre close do vidro */}
        <Sequence from={C.linhas} durationInFrames={C.fim - C.linhas + 12}>
          <Transicao entrada="desfoque" fim={C.fim - C.linhas + 12} dur={16}>
            <ProductStage opaco fundo={fundoPalco} luz={ouro} reflexo={false}>
              <AbsoluteFill style={{filter: 'blur(2px)'}}>
                <Cena3D w={w} h={h} corLiquido={props.corLiquido} corTampa={props.corTampa} giro={[2.2, 2.8]} dolly={[4.6, 3.9]} y={0.1} dur={130} />
              </AbsoluteFill>
            </ProductStage>
            <AbsoluteFill style={{background: 'linear-gradient(transparent 30%, rgba(14,13,11,0.75))'}} />
            {props.linhas.map((l, i) => {
              const inicio = 10 + i * 36;
              return (
                <Sequence key={i} from={inicio} durationInFrames={i === props.linhas.length - 1 ? 200 : 40} layout="none">
                  <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', padding: `0 ${w * 0.08}px ${h * 0.14}px`, textAlign: 'center'}}>
                    <div style={{fontFamily: corpo, fontSize: 58 * u, letterSpacing: '0.04em', color: brand.cores.texto, fontWeight: 300}}>
                      <SplitChars texto={l} porLetra={0.8} />
                    </div>
                  </AbsoluteFill>
                </Sequence>
              );
            })}
          </Transicao>
        </Sequence>

        {/* 5. Fecho: produto de frente, assinatura e aviso de marca fictícia */}
        <Sequence from={C.fim}>
          <ProductStage opaco fundo={fundoPalco} luz={ouro} horizonte={vertical ? 0.56 : 0.68}>
            <Cena3D w={w} h={h} corLiquido={props.corLiquido} corTampa={props.corTampa} giro={[Math.PI * 1.9, Math.PI * 2]} dolly={[10.5, 10]} y={vertical ? 0.9 : 0.35} dur={90} />
          </ProductStage>
          <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: h * (vertical ? 0.17 : 0.12), textAlign: 'center'}}>
            <div style={{fontFamily: titulo, fontStyle: 'italic', fontSize: 92 * u, color: ouro}}><SplitChars texto={props.nome} start={4} porLetra={1.4} /></div>
            <div style={{fontFamily: corpo, fontSize: 26 * u, letterSpacing: '0.3em', textTransform: 'uppercase', color: brand.cores.secundario, marginTop: 18 * u}}>
              <SplitChars texto={props.assinatura} start={20} porLetra={0.6} />
            </div>
          </AbsoluteFill>
          {props.aviso && (
            <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 40 * u}}>
              <div style={{fontFamily: familia(brand, 'mono'), fontSize: 20 * u, color: brand.cores.secundario, opacity: 0.85}}>{props.aviso}</div>
            </AbsoluteFill>
          )}
          <Particulas tipo="poeira" quantidade={50} cor={ouro} semente={12} />
        </Sequence>
      </AbsoluteFill>
    </Acabamento>
  );
};
