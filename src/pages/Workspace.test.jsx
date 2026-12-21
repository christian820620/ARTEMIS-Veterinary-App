import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { getPatient } from "../services/patients";
import { createFinding, listFindings } from "../services/annotations";
import Workspace from "./Workspace";

vi.mock("../features/visualization/AnimalViewer", () => ({
  default: ({ findings, selectionMode, onSelect }) =>
    <output data-editable={!!(selectionMode || onSelect)}>{JSON.stringify(findings)}</output>,
}));

afterEach(() => { cleanup(); localStorage.clear(); });

it("presents only approved saved locations and restores an unsaved edit", () => {
  const patient = getPatient("P-10482");
  const base = { patientId:patient.id, modelId:"german-shepherd", meshId:"Model",
    position:[0,0,0], normal:null, faceIndex:null, highlight:null,
    title:"Private title", description:"Private note", severity:"Private severity", owner:"Shared explanation" };
  createFinding(patient.id,base);
  createFinding(patient.id,{ ...base, title:"Other", owner:"Unapproved", position:[1,1,1] });
  render(<MemoryRouter><Workspace patient={patient}/></MemoryRouter>);
  const button = name => screen.getByRole("button",{name});
  expect(button("Enter Presentation Mode")).toBeDisabled();
  fireEvent.click(screen.getByLabelText(/Present Private/));
  fireEvent.click(button("Edit Private title"));
  fireEvent.change(screen.getByLabelText("Title"),{target:{value:"Draft"}});
  fireEvent.click(button("Enter Presentation Mode"));
  expect(screen.getByText("Shared explanation")).toBeInTheDocument();
  expect(document.body.textContent).not.toMatch(/Private|Unapproved|Draft|Cooper|Save finding|Delete/);
  expect(screen.getByRole("status")).toHaveAttribute("data-editable","false");
  fireEvent.click(button("Exit Presentation Mode"));
  expect(screen.getByLabelText("Title")).toHaveValue("Draft");
  expect(listFindings(patient.id)[0].title).toBe("Private title");
});
