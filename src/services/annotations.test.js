import { afterEach, expect, it } from "vitest";
import { createFinding, deleteFinding, getFinding, listFindings, updateFinding } from "./annotations";
import { resetRecords, addPatient } from "./patients";

const id = "P-10482";
const draft = { patientId: id, modelId: "german-shepherd", meshId: "Model",
  position: [0,0,.1], normal: [0,0,1], faceIndex: 1, highlight: null,
  title: "Example", description: "Private", owner: "", severity: "" };

afterEach(() => { localStorage.clear(); resetRecords(); });

it("persists independent findings through a patient reset, edit and delete", () => {
  const [a] = createFinding(id,draft);
  const [,b] = createFinding(id,{ ...draft, highlight: { radius:.1,color:"#123456",opacity:.5 } });
  resetRecords();
  expect(listFindings("P-10484")).toEqual([]);
  expect(getFinding(id,b.id)).toEqual(b);
  updateFinding(id,{ ...a, title:"Updated" });
  expect(getFinding(id,a.id).title).toBe("Updated");
  deleteFinding(id,a.id);
  expect(listFindings(id)).toEqual([b]);
});

it("rejects mismatched, temporary and malformed records without overwriting", () => {
  expect(() => createFinding("P-10484",draft)).toThrow();
  expect(() => createFinding(addPatient({species:"Canine"}).id,draft)).toThrow();
  const [item] = createFinding(id,draft);
  const key = localStorage.key(0);
  for (const data of ["{","null",JSON.stringify([{ ...item, asset:"old" }]),JSON.stringify([{ ...item, position:[0] }])]) {
    localStorage.setItem(key,data);
    expect(() => createFinding(id,draft)).toThrow();
    expect(localStorage.getItem(key)).toBe(data);
  }
});
