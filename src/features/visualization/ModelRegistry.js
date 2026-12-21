export const MODEL_REGISTRY = {
  Canine: {
    id: "german-shepherd",
    meshes: ["Model"],
    label: "Representative German Shepherd",
    path: "/models/canine/low-poly-german-shepherd-dog-3d-model-free/source/German%20shepherd_glb.glb",
    available: true,
  },
  Feline: {
    id: "feline-unavailable",
    label: "Feline model",
    path: null,
    available: false,
  },
};

export function getModelForSpecies(species) {
  return MODEL_REGISTRY[species] || null;
}
