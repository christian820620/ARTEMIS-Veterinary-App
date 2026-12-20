import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function AnimalModel({ model, onReady }) {
  const { scene } = useGLTF(model.path);
  const transform = useMemo(() => {
    scene.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(scene);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 3.2 / Math.max(size.x, size.y, size.z);

    scene.traverse((object) => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    return {
      scale,
      position: [-center.x * scale, -center.y * scale, -center.z * scale],
    };
  }, [scene]);

  useEffect(() => {
    onReady();
  }, [onReady]);

  return <group scale={transform.scale} position={transform.position}>
    <primitive object={scene} />
  </group>;
}

useGLTF.preload("/models/canine/low-poly-german-shepherd-dog-3d-model-free/source/German%20shepherd_glb.glb");
