import React, {useMemo} from 'react';
import * as THREE from 'three';

/**
 * Frasco de perfume genérico (desenho nosso, não copia nenhum produto real):
 * corpo de vidro por torno (LatheGeometry), líquido, colarinho e tampa facetada.
 * Sem texturas externas: só materiais físicos do three.
 */
export const Frasco: React.FC<{rotY: number; corLiquido: string; corTampa: string; brilho?: number}> = ({rotY, corLiquido, corTampa, brilho = 1}) => {
  const perfil = useMemo(() => {
    // meia-silhueta (x = raio, y = altura) de um frasco ombro-reto
    const pts: [number, number][] = [[0, -1.4], [0.95, -1.4], [1.05, -1.3], [1.08, -1.0], [1.08, 0.75], [1.0, 0.95], [0.55, 1.1], [0.3, 1.15], [0.3, 1.3], [0, 1.3]];
    return pts.map(([x, y]) => new THREE.Vector2(x, y));
  }, []);
  const liquido = useMemo(() => [[0, -1.3], [0.98, -1.3], [1.0, -1.0], [1.0, 0.55], [0, 0.55]].map(([x, y]) => new THREE.Vector2(x, y)), []);
  // Vidro: só reflexos somados (mistura aditiva). Transmissão real do three não funciona no render headless.
  return (
    <group rotation={[0.08, rotY, 0]}>
      <mesh renderOrder={2}>
        <latheGeometry args={[perfil, 96]} />
        <meshPhysicalMaterial color="#000000" roughness={0.03} metalness={0.05} clearcoat={1} clearcoatRoughness={0.02} envMapIntensity={3 * brilho} transparent blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh scale={[0.96, 1, 0.96]}>
        <latheGeometry args={[liquido, 96]} />
        <meshPhysicalMaterial color={corLiquido} roughness={0.1} envMapIntensity={0.8} transparent opacity={0.9} emissive={corLiquido} emissiveIntensity={0.1} />
      </mesh>
      <mesh position={[0, 1.38, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.16, 48]} />
        <meshStandardMaterial color={corTampa} metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[0, 1.88, 0]}>
        <cylinderGeometry args={[0.52, 0.6, 0.86, 8]} />
        <meshStandardMaterial color={corTampa} metalness={1} roughness={0.18} flatShading />
      </mesh>
    </group>
  );
};
