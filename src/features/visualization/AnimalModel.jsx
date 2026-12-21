import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import SurfaceMarker from "./SurfaceMarker";
import { createSurfaceSelection, isIntentionalClick } from "./selection";

export default function AnimalModel({ model, patientId, selectionMode, selection, onSelect, onReady }) {
  const { scene } = useGLTF(model.path);
  const modelGroupRef = useRef();
  const pointerStartRef = useRef(null);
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

  function handlePointerDown(event) {
    if (!selectionMode) return;
    event.stopPropagation();
    pointerStartRef.current = { x: event.nativeEvent.clientX, y: event.nativeEvent.clientY };
  }

  function handlePointerUp(event) {
    if (!selectionMode || !pointerStartRef.current) return;
    const end = { x: event.nativeEvent.clientX, y: event.nativeEvent.clientY };
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!isIntentionalClick(start, end)) return;
    event.stopPropagation();
    onSelect(createSurfaceSelection({
      model,
      patientId,
      intersection: event,
      modelGroup: modelGroupRef.current,
    }));
  }

  return <group ref={modelGroupRef} scale={transform.scale} position={transform.position}>
    <primitive object={scene} onPointerDown={handlePointerDown} onPointerUp={handlePointerUp} />
    {selection && <SurfaceMarker position={selection.position} normal={selection.normal} />}
  </group>;
}

useGLTF.preload("/models/canine/low-poly-german-shepherd-dog-3d-model-free/source/German%20shepherd_glb.glb");
