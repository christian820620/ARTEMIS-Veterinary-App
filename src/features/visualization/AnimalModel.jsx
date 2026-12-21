import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import AnnotationMarker from "./AnnotationMarker";
import SurfaceHighlight from "./SurfaceHighlight";
import SurfaceMarker from "./SurfaceMarker";
import { createSurfaceSelection } from "./selection";

export default function AnimalModel({ model, patientId, selectionMode, selection, findings = [], active, onFocus, onSelect, onReady, gesture }) {
  const { scene: source } = useGLTF(model.path);
  const scene = useMemo(() => source.clone(), [source]);
  const modelGroupRef = useRef();
  const pointerStartRef = useRef(null);
  const transform = useMemo(() => {
    scene.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(scene);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 3.2 / Math.max(size.x, size.y, size.z);

    const meshes = new Map();
    scene.traverse((object) => {
      if (object.isMesh) {
        if (!object.name) object.name = `mesh-${meshes.size}`;
        meshes.set(object.name, { geometry: object.geometry, matrixWorld: object.matrixWorld.clone() });
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    return {
      meshes, scale,
      position: [-center.x * scale, -center.y * scale, -center.z * scale],
    };
  }, [scene]);

  useEffect(() => {
    onReady();
  }, [onReady]);

  function handlePointerDown(event) {
    if (!selectionMode || event.button !== 0 || !event.isPrimary) return;
    event.stopPropagation();
    pointerStartRef.current = gesture.current;
  }

  function handlePointerUp(event) {
    if (!selectionMode || event.button !== 0 || !event.isPrimary || !pointerStartRef.current) return;
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (start !== gesture.current) return;
    event.stopPropagation();
    onSelect(createSurfaceSelection({
      model,
      patientId,
      intersection: event,
      modelGroup: modelGroupRef.current,
    }));
  }

  return <group ref={modelGroupRef} scale={transform.scale} position={transform.position}>
    <primitive object={scene} onPointerDown={handlePointerDown} onPointerUp={handlePointerUp}
      onClick={event => event.stopPropagation()} />
    {findings.map(item => item.highlight && <SurfaceHighlight key={item.id}
      mesh={transform.meshes.get(item.meshId)} point={item} order={item.number} />)}
    {findings.map(item => <AnnotationMarker key={item.id} item={item} active={active === item.id} onFocus={onFocus} />)}
    {selection?.highlight && <SurfaceHighlight mesh={transform.meshes.get(selection.meshId)} point={selection} order={999} />}
    {selection && <SurfaceMarker position={selection.position} normal={selection.normal} />}
  </group>;
}

useGLTF.preload("/models/canine/low-poly-german-shepherd-dog-3d-model-free/source/German%20shepherd_glb.glb");
