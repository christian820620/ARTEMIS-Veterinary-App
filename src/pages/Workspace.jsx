import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PatientHeading } from "../components/PatientHeading";
import AnimalViewer from "../features/visualization/AnimalViewer";
import { getModelForSpecies } from "../features/visualization/ModelRegistry";

export default function Workspace({ patient: p }) {
  const viewerRef = useRef();
  const [selectionMode, setSelectionMode] = useState(false);
  const [selection, setSelection] = useState(null);
  const model = getModelForSpecies(p.species);
  const modelAvailable = Boolean(model?.available);

  useEffect(() => {
    setSelection(null);
    setSelectionMode(false);
  }, [p.id, model?.id]);

  return <div className="content"><PatientHeading patient={p}>
    <Link className="secondary-button" to={`/patients/${p.id}`}>Back to record</Link>
  </PatientHeading>
    <div className="patient-grid"><section className="card patient-section"><div className="card-heading"><div>
      <h2>3D workspace</h2>
      <p>{modelAvailable ? "Interactive representative model" : "Model availability"}</p>
    </div></div>
      {modelAvailable ? <>
        <AnimalViewer
          ref={viewerRef}
          model={model}
          patientId={p.id}
          selectionMode={selectionMode}
          selection={selection}
          onSelect={setSelection}
        />
        <p className="viewer-disclaimer">Representative German Shepherd model for visualization only. It is not an exact reconstruction of {p.name}’s anatomy or breed.</p>
      </> : <div className="render-area viewer-unavailable"><h2>Feline model deferred.</h2><p>Feline model not yet available.</p></div>}
      <div className="record-entry"><h2>Medical observations</h2><p>{p.history || "Not recorded"}</p></div>
    </section>
      <aside className="card compact-card"><h2>Viewer controls</h2><p>{modelAvailable ? "Drag to rotate · scroll to zoom · right-drag to pan" : "Unavailable until a feline model is provided."}</p>
        <fieldset disabled={!modelAvailable}><label>Model selection<select aria-label="Model selection"><option>{model?.label || `${p.species} model`}</option></select></label>
          <button type="button" className="secondary-button" onClick={() => viewerRef.current?.reset()}>Reset camera</button>
          <button
            type="button"
            className={`secondary-button${selectionMode ? " active" : ""}`}
            aria-pressed={selectionMode}
            onClick={() => setSelectionMode((active) => !active)}
          >{selectionMode ? "Exit selection mode" : "Select surface"}</button>
          {selectionMode && <p className="selection-instruction" role="status">Click an area on the model to place a surface marker. Dragging will continue to move the camera.</p>}
          <button type="button" className="secondary-button" onClick={() => setSelection(null)} disabled={!selection}>Clear selection</button>
          <button type="button" className="secondary-button" disabled>Place annotation</button>
          <button type="button" className="secondary-button" disabled>Highlight surface</button>
        </fieldset>
      </aside></div></div>;
}
