import { useMemo } from "react";
import { Color, Matrix3, Vector3 } from "three";

// Reuse the exact triangles. Evaluate distance and orientation before viewer fitting.
export default function SurfaceHighlight({ mesh, point, order }) {
  const { radius, color, opacity } = point.highlight;
  const uniforms = useMemo(() => ({
    assetMatrix: { value: mesh.matrixWorld },
    center: { value: new Vector3(...point.position) },
    direction: { value: new Vector3(...(point.normal || [0, 0, 0])) },
    normals: { value: new Matrix3().getNormalMatrix(mesh.matrixWorld) },
    tint: { value: new Color(color) },
    radius: { value: radius },
    strength: { value: opacity },
  }), [mesh, point.position, point.normal, color, radius, opacity]);

  return <mesh geometry={mesh.geometry} matrix={mesh.matrixWorld} matrixAutoUpdate={false}
    renderOrder={order} raycast={() => null}>
    <shaderMaterial transparent depthTest depthWrite={false} polygonOffset polygonOffsetFactor={-1}
      polygonOffsetUnits={-1} uniforms={uniforms} uniformsNeedUpdate
      vertexShader={`
        uniform mat4 assetMatrix;
        uniform mat3 normals;
        varying vec3 p, n;
        void main() {
          p = (assetMatrix * vec4(position, 1.)).xyz;
          n = normals * normal;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`}
      fragmentShader={`
        varying vec3 p, n;
        uniform vec3 center, direction, tint;
        uniform float radius, strength;
        void main() {
          vec3 delta = p - center;
          float edge = 1. - smoothstep(.78, 1., length(delta) / radius);
          float facing = smoothstep(-.05, .35, dot(normalize(n), direction));
          float depth = 1. - smoothstep(.35, .7, abs(dot(delta, direction)) / radius);
          float alpha = strength * edge * depth * (length(direction) > .5 ? facing : 1.);
          if (alpha <= .001) discard;
          gl_FragColor = vec4(tint, alpha);
          #include <colorspace_fragment>
        }`} />
  </mesh>;
}
