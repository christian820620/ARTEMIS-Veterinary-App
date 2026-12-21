import { useMemo } from "react";
import * as THREE from "three";

export default function SurfaceMarker({ position, normal }) {
  const markerPosition = useMemo(() => {
    const point = new THREE.Vector3(...position);
    if (normal) point.add(new THREE.Vector3(...normal).normalize().multiplyScalar(0.035));
    return point;
  }, [normal, position]);

  return <mesh position={markerPosition} raycast={() => null} renderOrder={1}>
    <sphereGeometry args={[0.055, 16, 12]} />
    <meshBasicMaterial color="#e27857" depthTest depthWrite={false} />
  </mesh>;
}
