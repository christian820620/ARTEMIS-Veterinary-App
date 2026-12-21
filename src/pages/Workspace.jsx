import { readSummary, createFinding, updateFinding, deleteFinding } from "../services/annotations";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PatientHeading } from "../components/PatientHeading";
import Presentation from "../features/visualization/Presentation";
import AnimalViewer from "../features/visualization/AnimalViewer";
import HighlightControls from "../features/visualization/HighlightControls";
import FindingsPanel from "../features/visualization/FindingsPanel";
import { getModelForSpecies } from "../features/visualization/ModelRegistry";

export default function Workspace({ patient }) {
  const model = getModelForSpecies(patient.species);
  return <ClinicalViewer key={patient.id + model?.id} patient={patient} model={model} />;
}

function ClinicalViewer({ patient, model }) {
  const viewer = useRef();
  const [selecting, setSelecting] = useState(false);
  const [point, setPoint] = useState(null);
  const [draft, setDraft] = useState(null);
  const [active, setActive] = useState(null);
  const [initial] = useState(() => readSummary(patient));
  const [findings, setFindings] = useState(initial.rows);
  const [error, setError] = useState(initial.error);
  const [hidden, setHidden] = useState([]);
  const [approved, setApproved] = useState([]);
  const [initialView, setInitialView] = useState(null);
  const [slides, setSlides] = useState(null);
  const available = model?.available;
  const visible = findings.map((item, index) => ({
    ...(draft?.id === item.id ? draft : item), number: index + 1,
  })).filter(item => !hidden.includes(item.id));

  function focus(id) {
    setActive(id);
    setHidden(ids => ids.filter(key => key !== id));
  }

  function save(event) {
    event.preventDefault();
    if (!draft.title.trim() || !draft.description.trim()) return;
    try {
      const rows = draft.id ? updateFinding(patient.id, draft) : createFinding(patient.id, draft);
      setFindings(rows);
      setApproved(ids => ids.filter(id => id !== draft.id));
      focus(draft.id || rows.at(-1).id);
      setError(null);
    } catch (err) {
      setError(err.message);
      return;
    }
    setDraft(null);
    if (!draft.id) setPoint(null);
  }

  function remove(id) {
    if (!window.confirm("Delete this saved finding?")) return;
    try {
      setFindings(deleteFinding(patient.id, id));
      setError(null);
    } catch (err) {
      setError(err.message);
      return;
    }
    setApproved(ids => ids.filter(key => key !== id));
    if (active === id) setActive(null);
  }

  function present() {
    const items = findings.filter(f => approved.includes(f.id))
      .map(({ id, position, normal, meshId, highlight, owner }, index) =>
        ({ id, position, normal, meshId, highlight, owner: owner.trim(), number: index + 1 }));
    setInitialView(viewer.current?.snapshot());
    if (items.length) setSlides(items);
  }

  if (slides) return <Presentation model={model} items={slides} exit={() => setSlides(null)} />;

  return <div className="content">
    <PatientHeading patient={patient}>
      <Link className="secondary-button" to={`/patients/${patient.id}`}>Back to record</Link>
    </PatientHeading>
    <div className="patient-grid visual-grid">
      <section className="card patient-section">
        <div className="card-heading"><h2>3D workspace</h2>
          {available && <button className="primary-button" disabled={!approved.length} onClick={present}>Enter Presentation Mode</button>}
        </div>
        {available && <p className="viewer-disclaimer">Check “Present” on saved findings below. Only approved markers, highlights and owner explanations are shared, even if hidden in this view.</p>}
        {available ? <>
          <AnimalViewer initialView={initialView} ref={viewer} model={model} patientId={patient.id}
            selectionMode={selecting} selection={draft?.id ? null : draft || point}
            onSelect={value => { setPoint(value); setActive(null); }}
            findings={visible} active={active} onFocus={focus} />
          <p className="viewer-disclaimer">{model.label} · Not an exact reconstruction of this patient’s anatomy or breed.</p>
          <FindingsPanel {...{ findings, active, focus, hidden, setHidden, remove, approved, setApproved }}
            editing={!!draft} edit={item => { focus(item.id); setDraft(item); setSelecting(false); }} />
        </> : <div className="render-area viewer-unavailable"><h2>Feline model deferred.</h2><p>Feline model not yet available.</p></div>}
        <div className="record-entry"><h2>Medical observations</h2><p>{patient.history || "Not recorded"}</p></div>
      </section>
      <aside className="card compact-card">
        <h2>Viewer controls</h2>
        <p>{available ? "Drag to rotate · scroll to zoom · right-drag to pan" : "Unavailable until a feline model is provided."}</p>
        {error && <p role="alert">{error}</p>}
        <fieldset disabled={!available}>
          <label>Model selection<select><option>{model?.label}</option></select></label>
          <button className="secondary-button" onClick={() => viewer.current?.reset()}>Reset camera</button>
          {!draft && <>
            <button className={selecting ? "secondary-button active" : "secondary-button"} aria-pressed={selecting}
              onClick={() => setSelecting(!selecting)}>{selecting ? "Exit selection mode" : "Select surface"}</button>
            {selecting && <p className="selection-instruction" role="status">Click an area to place or replace the temporary point. Drag to rotate.</p>}
            {point && <h3>Temporary selection</h3>}
            <button className="secondary-button" disabled={!point} onClick={() => setPoint(null)}>Clear selection</button>
          </>}
          {draft && <h3>{draft.id ? "Unsaved edit" : "New finding · unsaved"}</h3>}
          <HighlightControls point={draft || point} onChange={draft ? setDraft : setPoint} />
          {draft ? <form onSubmit={save}>
            {[["title","Title"],["description","Clinical description"],["owner","Owner explanation (optional)"],["severity","Severity (optional)"]].map(([key,label]) => {
              const Field = key === "description" || key === "owner" ? "textarea" : "input";
              return <label key={key}>{label}<Field required={key === "title" || key === "description"}
                value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} /></label>;
            })}
            <button className="primary-button" disabled={!draft.title.trim() || !draft.description.trim()}>Save finding</button>
            <button type="button" className="secondary-button" onClick={() => setDraft(null)}>Cancel</button>
          </form> : <button className="primary-button" disabled={!point || !!initial.error} onClick={() => {
            setSelecting(false);
            setDraft({ highlight: null, ...point, title: "", description: "", owner: "", severity: "" });
          }}>Add finding</button>}
        </fieldset>
      </aside>
    </div>
  </div>;
}
