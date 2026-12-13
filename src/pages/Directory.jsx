import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "../components/Brand";
import { listPatients, addPatient } from "../services/patients";

export default function Directory({ notes = false }) {
  const [query, setQuery] = useState("");
  const [species, setSpecies] = useState("");
  const dialog = useRef(null);
  const navigate = useNavigate();
  const matches = listPatients().filter(p => (!species || p.species === species) && [p.name,p.owner,p.breed,p.id].some(value => value.toLowerCase().includes(query.trim().toLowerCase())));
  function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    for (const key of Object.keys(fields)) fields[key] = fields[key].trim();
    const patient = addPatient(fields);
    dialog.current.close();
    navigate("/patients/" + patient.id);
  }
  return <div className="content"><div className="welcome-row"><div><span className="eyebrow">Willow Creek</span><h1>{notes ? "Clinical notes" : "Patient directory"}</h1><p>{notes ? "Select a patient to open their SOAP note." : "Find a patient and open their clinical record."}</p></div><button className="primary-button" onClick={() => dialog.current.showModal()}><Icon name="plus"/>Add patient</button></div>
    <section className="card patient-section"><div className="directory-tools"><label className="message-search"><Icon name="search"/><input aria-label="Search patients" placeholder="Search by patient, owner or ID" value={query} onChange={e => setQuery(e.target.value)}/></label><select aria-label="Filter by species" value={species} onChange={e => setSpecies(e.target.value)}><option value="">All species</option><option>Canine</option><option>Feline</option></select></div>
    <div className="table-scroll"><table><thead><tr>{["Patient","Species","Owner","Visit"].map(label => <th key={label}>{label}</th>)}</tr></thead><tbody>{matches.map(p => <tr key={p.id}><td><Link to={"/patients/" + p.id + (notes ? "/note" : "")}>{p.name}</Link><small>{p.breed}</small></td><td>{p.species}</td><td>{p.owner}</td><td>{p.reason}</td></tr>)}</tbody></table></div>{!matches.length && <p role="status">No matching patients.</p>}</section>
    <dialog ref={dialog} aria-labelledby="add-title"><form onSubmit={submit}><h2 id="add-title">Add fictional patient</h2>{[["name","Patient name"],["owner","Owner name"],["breed","Breed"]].map(([key,label]) => <label key={key}>{label}<input name={key} required pattern=".*\S.*" maxLength={80}/></label>)}<label>Species<select name="species"><option>Canine</option><option>Feline</option></select></label><div className="patient-actions"><button type="button" className="secondary-button" onClick={() => dialog.current.close()}>Cancel</button><button className="primary-button">Add patient</button></div></form></dialog></div>;
}
