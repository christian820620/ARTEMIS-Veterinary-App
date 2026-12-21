import { Link } from "react-router-dom";
import { readSummary } from "../../services/annotations";

export default function FindingSummary({ patient }) {
  const { rows, error } = readSummary(patient);
  return <section className="card compact-card findings">
    <h2>Visual findings {error ? "" : "· " + rows.length}</h2>
    {error ? <p role="alert">{error}</p> : <p>Patient record · not linked to a specific visit</p>}
    {rows.map(f => <article key={f.id}><strong>{f.title}</strong><p>{f.description}</p></article>)}
    <Link className="secondary-button" to={`/patients/${patient.id}/viewer`}>Open 3D workspace</Link>
  </section>;
}
