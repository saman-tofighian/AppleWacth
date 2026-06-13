import { OrbitControls, Stage, useGLTF } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';

export default function Model({ color }) {
  const { scene } = useGLTF('/apple_watch.glb');

  useEffect(() => {
    scene.traverse((obj) => {
      if (!obj.isMesh) return;

      const name = obj.name.toLowerCase();

      const isStrap =
        name.includes('strap') ||
        name.includes('band') ||
        name.includes('leather');

      if (isStrap && obj.material) {
        const mat = obj.material;

        if (mat.map) mat.map = null;

        mat.color = new THREE.Color(color);

        mat.metalness = 0.2;
        mat.roughness = 0.8;

        mat.needsUpdate = true;
      }
    });
  }, [scene, color]);

  return (
    <>
      <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.6} />

      <Stage environment='city' intensity={1.5}>
        <primitive object={scene} scale={1.6} />
      </Stage>
    </>
  );
}
