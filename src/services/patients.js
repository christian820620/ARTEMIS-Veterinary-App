const examples = [
  ["Cooper Williams", "Jamie Williams", "Canine", "Golden Retriever", "6 years", "Annual wellness", "9:30", "AM", "Checked in", "Seasonal itching has improved.", "Mild dental calculus", "Dental review at follow-up."],
  ["Luna Patel", "Aisha Patel", "Feline", "Domestic Shorthair", "3 years", "Vaccination", "10:15", "AM", "Upcoming", "Previous vaccinations tolerated.", "Routine preventive visit", "Review vaccination history."],
  ["Milo Thompson", "Sofia Thompson", "Canine", "Cavapoo", "2 years", "Skin irritation", "11:00", "AM", "Upcoming", "Owner noticed scratching this week.", "Assessment pending", "Skin examination planned."],
  ["Pepper Greene", "Theo Greene", "Canine", "French Bulldog", "4 years", "Follow-up", "1:30", "PM", "Confirmed", "Returning for mobility review.", "Previous limb discomfort", "Reassess gait at visit."]
];
function initialPatients() {
  return examples.map(([name, owner, species, breed, age, reason, time, period, status, history, diagnosis, treatment], i) => ({
    vitals: i === 0 ? {Weight:"31.4 kg", Temperature:"38.4 °C", "Heart rate":"88 bpm", "Respiratory rate":"24 rpm"} : {},
    stable: true, id: "P-" + (10482+i), name, owner, species, breed, age, reason, time, period, status, history, diagnosis, treatment
  }));
}
let records = initialPatients();
export function listPatients() { return records; }
export function getPatient(id) { return records.find(p => p.id === id); }
export function addPatient(fields) {
  const patient = { ...fields, stable: false, id: "P-" + crypto.randomUUID(), reason: "Initial visit" };
  records = [...records, patient];
  return patient;
}
export function saveNote(id, note) {
  records = records.map(p => p.id === id ? { ...p, note } : p);
}
export function resetRecords() { records = initialPatients(); }
