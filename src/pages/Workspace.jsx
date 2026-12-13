import { Box } from "lucide-react";
import { Link } from "react-router-dom";
import { PatientHeading } from "../components/PatientHeading";
export default function Workspace({ patient: p }) {
  return <div className="content"><PatientHeading patient={p}><Link className="secondary-button" to={"/patients/"+p.id}>Back to record</Link></PatientHeading>
    <div className="patient-grid"><section className="card patient-section"><div className="card-heading"><div><h2>3D workspace</h2><p>Rendering preview · not yet interactive</p></div></div><div className="render-area"><Box size={48}/><h2>No model loaded</h2><p>{p.species === "Feline" ? "Feline model deferred." : "Canine model integration is planned for the visualization phase."}</p></div><div className="record-entry"><h2>Medical observations</h2><p>{p.history || "Not recorded"}</p></div></section>
    <aside className="card compact-card"><h2>Viewer controls</h2><p>Unavailable in this phase</p><fieldset disabled><label>Model selection<select><option>{p.species} model</option></select></label>{["Orbit camera","Zoom","Place annotation","Highlight surface"].map(action => <button key={action} className="secondary-button">{action}</button>)}</fieldset></aside></div></div>;
}
