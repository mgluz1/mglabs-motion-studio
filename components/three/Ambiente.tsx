import {useEffect} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

/** Reflexos de estúdio gerados localmente (RoomEnvironment do three): nenhum HDRI baixado da internet. */
export const Ambiente: React.FC<{intensidade?: number}> = ({intensidade = 1}) => {
  const {gl, scene} = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = intensidade;
    return () => { env.dispose(); pmrem.dispose(); };
  }, [gl, scene, intensidade]);
  return null;
};
