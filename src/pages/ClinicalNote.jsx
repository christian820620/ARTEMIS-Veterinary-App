import { useState } from "react";
import { Link } from "react-router-dom";
import FindingSummary from "../features/visualization/FindingSummary";
import { saveNote } from "../services/patients";
import { PetAvatar } from "../components/PetAvatar";
const sections = [
  ["Subjective","History and client observations"],["Objective","Examination findings"],
  ["Assessment","Diagnosis and clinical impression"],["Plan","Treatment and follow-up"]
];
export default function ClinicalNote({ patient: p }) {
  const [fields,setFields] = useState(p.note?.fields || {Subjective:p.history || "", Objective:"", Assessment:p.diagnosis || "", Plan:p.treatment || ""});
  const [status,setStatus] = useState(p.note?.status || "Unsaved");
  const [vitals,setVitals] = useState(p.note?.vitals || p.vitals || {});
  function submit(event) {
    event.preventDefault();
    const complete = event.nativeEvent.submitter?.value === "complete";
    if (complete && sections.some(([key]) => !fields[key].trim())) {
      setStatus("Complete all four SOAP sections first.");
      return;
    }
    const next = complete ? "Complete" : "Draft";
    saveNote(p.id,{fields,vitals,status:next});
    setStatus(next);
  }
  return <form className="content note-page" onSubmit={submit}><div className="note-title-row"><div><div className="breadcrumbs"><Link to={"/patients/"+p.id}>{p.name}</Link> / Clinical note</div><h1>{p.reason}</h1></div><div><button className="secondary-button" value="draft">Save draft</button><button className="primary-button" value="complete">Complete note</button></div></div>
    <div className="note-layout"><section className="card note-editor"><div className="note-patient"><PetAvatar small name={p.name}/><div><b>{p.name}</b><span>{p.breed}</span></div><Link to={"/patients/"+p.id}>View patient</Link></div>
    {sections.map(([key,hint]) => <section key={key} className="note-field"><div><h2><label htmlFor={key}>{key}</label></h2><span>{hint}</span></div>{key === "Objective" && <div className="vitals">{["Weight","Temperature","Heart rate","Respiratory rate"].map(label => <label key={label}>{label}<input value={vitals[label] || ""} onChange={e => { setVitals({...vitals,[label]:e.target.value}); setStatus("Unsaved changes"); }}/></label>)}</div>}<textarea id={key} value={fields[key]} onChange={e => { setFields({...fields,[key]:e.target.value}); setStatus("Unsaved changes"); }}/></section>)}</section>
    <aside className="note-aside"><div className="card compact-card"><h2>Note details</h2><dl><div><dt>Clinician</dt><dd>Dr. Maya Chen</dd></div><div><dt>Status</dt><dd role="status">{status}</dd></div></dl><p>Demo edits last until refresh or sign-out.</p></div><FindingSummary patient={p}/></aside></div></form>;
}
