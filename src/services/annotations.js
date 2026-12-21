import { getPatient } from "./patients";
import { getModelForSpecies } from "../features/visualization/ModelRegistry";

function scope(id) {
  const patient = getPatient(id);
  const model = getModelForSpecies(patient?.species);
  if (!patient?.stable || !model?.available) throw Error("Saving requires a stable demo patient and available model.");
  return { model, key: "artemis.findings.v1:" + id + ":" + model.id };
}

const triple = v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite);
const between = (n,min,max) => Number.isFinite(n) && n >= min && n <= max;

function check(rows, id, model) {
  function valid(f) {
    const h = f?.highlight;
    return f && f.patientId === id && f.modelId === model.id && f.asset === model.path &&
      model.meshes.includes(f.meshId) && triple(f.position) && (f.normal === null || triple(f.normal)) &&
      (f.faceIndex === null || (Number.isSafeInteger(f.faceIndex) && f.faceIndex >= 0)) &&
      [f.id,f.title,f.description].every(s => typeof s === "string" && s.trim()) &&
      [f.owner,f.severity].every(s => typeof s === "string") &&
      [f.createdAt,f.updatedAt].every(s => typeof s === "string" && Number.isFinite(Date.parse(s))) &&
      (h === null || (h && between(h.radius,.02,.25) && between(h.opacity,.05,1) &&
        typeof h.color === "string" && /^#[0-9a-f]{6}$/i.test(h.color)));
  }
  if (!Array.isArray(rows) || !rows.every(valid) || new Set(rows.map(f => f.id)).size !== rows.length)
    throw Error("Incompatible visual findings. Stored data was not overwritten.");
  return rows;
}

export function listFindings(id) {
  const { model, key } = scope(id);
  let rows;
  try {
    rows = JSON.parse(localStorage.getItem(key) ?? "[]");
  } catch {
    throw Error("Cannot read saved findings. Check browser storage.");
  }
  return check(rows,id,model);
}

export function getFinding(id, findingId) {
  return listFindings(id).find(f => f.id === findingId);
}

function write(id, rows) {
  const { model, key } = scope(id);
  check(rows,id,model);
  try {
    localStorage.setItem(key, JSON.stringify(rows));
  } catch {
    throw Error("Could not save changes. Check browser storage and retry.");
  }
  return rows;
}

export function createFinding(id, draft) {
  const now = new Date().toISOString();
  const item = { ...draft, asset: scope(id).model.path, id: crypto.randomUUID(), createdAt: now, updatedAt: now };
  return write(id, [...listFindings(id), item]);
}

export function updateFinding(id, draft) {
  const rows = listFindings(id);
  const original = rows.find(f => f.id === draft.id);
  if (!original || original.updatedAt !== draft.updatedAt) throw Error("Finding changed or missing. Reopen the patient.");
  return write(id, rows.map(f => f === original ?
    { ...draft, createdAt: f.createdAt, updatedAt: new Date().toISOString() } : f));
}

export function deleteFinding(id, findingId) {
  return write(id, listFindings(id).filter(f => f.id !== findingId));
}

export function readSummary(patient) {
  if (!getModelForSpecies(patient.species)?.available) return { rows: [] };
  if (!patient.stable) return { rows: [], error: "Temporary patient: preview only. This record resets on refresh or sign-out." };
  try {
    return { rows: listFindings(patient.id) };
  } catch (error) {
    return { rows: [], error: error.message };
  }
}
