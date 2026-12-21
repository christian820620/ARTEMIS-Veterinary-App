import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { createSurfaceSelection, isIntentionalClick } from "./selection";

describe("surface selection utilities", () => {
  it("accounts for rotated parents and inverse-transpose normals under unequal scales", () => {
    const group = new THREE.Group();
    group.scale.set(2,3,4);
    group.rotation.y = .7;
    const mesh = new THREE.Mesh();
    mesh.name = "surface";
    mesh.position.set(1,2,3);
    mesh.scale.set(2,1,1);
    group.add(mesh);
    group.updateMatrixWorld(true);
    const hit = createSurfaceSelection({
      model: { id: "example" }, patientId: "demo", modelGroup: group,
      intersection: { object: mesh, point: mesh.localToWorld(new THREE.Vector3(1,0,0)),
        face: { normal: new THREE.Vector3(1,1,0).normalize() } },
    });
    expect(new THREE.Vector3(...hit.position).distanceTo(new THREE.Vector3(3,2,3))).toBeLessThan(1e-8);
    expect(hit.normal[1]).toBeCloseTo(2 * hit.normal[0]);
    expect(JSON.parse(JSON.stringify(hit))).toEqual(hit);
  });

  it("distinguishes a click from camera dragging", () => {
    expect(isIntentionalClick({ x: 10, y: 20 }, { x: 14, y: 23 })).toBe(true);
    expect(isIntentionalClick({ x: 10, y: 20 }, { x: 30, y: 20 })).toBe(false);
  });

  it("stores an intersection in fitted model-local coordinates", () => {
    const modelGroup = new THREE.Group();
    modelGroup.scale.setScalar(2);
    modelGroup.position.set(4, -1, 2);
    modelGroup.updateMatrixWorld(true);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial());
    mesh.name = "body-surface";
    modelGroup.add(mesh);
    modelGroup.updateMatrixWorld(true);

    const selection = createSurfaceSelection({
      model: { id: "german-shepherd" },
      patientId: "P-10482",
      modelGroup,
      intersection: {
        object: mesh,
        point: new THREE.Vector3(6, 1, 2),
        face: { normal: new THREE.Vector3(0, 0, 1) },
        faceIndex: 7,
      },
    });

    expect(selection).toEqual({
      modelId: "german-shepherd",
      patientId: "P-10482",
      meshId: "body-surface",
      position: [1, 1, 0],
      normal: [0, 0, 1],
      faceIndex: 7,
    });
  });
});
