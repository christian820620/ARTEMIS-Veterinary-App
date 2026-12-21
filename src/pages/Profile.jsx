import { useState } from "react";
import { Link } from "react-router-dom";
import FindingSummary from "../features/visualization/FindingSummary";
import { PatientHeading } from "../components/PatientHeading";
export default function Profile({ patient: p }) {
  const [tab, setTab] = useState("Overview");
  const sections = tab === "Overview" ? [["Medical history",p.history],["Diagnosis",p.diagnosis],["Treatment",p.treatment]] : [["Clinical note",p.note?.status], ...Object.entries(p.note?.fields || {})];
  return <div className="content"><PatientHeading patient={p}><Link className="secondary-button" to="viewer">3D visualization</Link><Link className="primary-button" to="note">Edit clinical note</Link></PatientHeading>
    <div className="patient-grid"><section className="card patient-section"><div className="filter-tabs">{["Overview","Clinical notes"].map(t => <button aria-pressed={tab === t} className={tab === t ? "active" : ""} key={t} onClick={() => setTab(t)}>{t}</button>)}</div>
    {tab === "Overview" && <div className="record-entry"><h2>Health summary</h2><div className="health-grid">{Object.entries(p.note?.vitals || p.vitals || {}).filter(([,value]) => value).map(([label,value]) => <div className="health-item" key={label}><div><small>{label}</small><b>{value}</b></div></div>)}</div>{!Object.values(p.note?.vitals || p.vitals || {}).some(Boolean) && <p>No vitals recorded.</p>}</div>}
    {sections.map(([label,value]) => <div className="record-entry" key={label}><h2>{label}</h2><p>{value || "Not recorded"}</p></div>)}</section><aside className="card compact-card"><h2>Care details</h2><dl><div><dt>Owner</dt><dd>{p.owner}</dd></div><div><dt>Visit</dt><dd>{p.reason}</dd></div><div><dt>Clinician</dt><dd>Dr. Maya Chen</dd></div></dl><FindingSummary patient={p}/></aside></div></div>;
}
