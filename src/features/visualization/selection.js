import * as THREE from "three";

export const SURFACE_CLICK_THRESHOLD = 6;

export function isIntentionalClick(start, end, threshold = SURFACE_CLICK_THRESHOLD) {
  if (!start || !end) return false;
  return Math.hypot(end.x - start.x, end.y - start.y) <= threshold;
}

export function vectorToArray(vector) {
  return vector ? [vector.x, vector.y, vector.z] : null;
}

export function worldPointToModelLocal(worldPoint, modelGroup) {
  return modelGroup.worldToLocal(worldPoint.clone());
}

export function worldNormalToModelLocal(worldNormal, modelGroup) {
  const inverse = new THREE.Matrix4().copy(modelGroup.matrixWorld).invert();
  return worldNormal.clone().applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(inverse));
}

export function createSurfaceSelection({ model, patientId, intersection, modelGroup }) {
  const mesh = intersection.object;
  const worldNormal = intersection.face?.normal
    ? intersection.face.normal.clone().applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld))
    : null;
  const localPoint = worldPointToModelLocal(intersection.point, modelGroup);
  const localNormal = worldNormal ? worldNormalToModelLocal(worldNormal, modelGroup) : null;

  return {
    modelId: model.id,
    patientId,
    meshId: mesh.name || mesh.uuid,
    position: vectorToArray(localPoint),
    normal: vectorToArray(localNormal),
    faceIndex: Number.isInteger(intersection.faceIndex) ? intersection.faceIndex : null,
  };
}
