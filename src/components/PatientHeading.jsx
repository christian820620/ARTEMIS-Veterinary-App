import { Link } from "react-router-dom";
import { PetAvatar } from "./PetAvatar";
import { Icon } from "./Brand";
export function PatientHeading({ patient, children }) {
  return <><div className="breadcrumbs"><Link to="/patients">Patients</Link><Icon name="chevron" size={13}/><Link to={"/patients/" + patient.id}>{patient.name}</Link></div>
    <div className="patient-header card"><PetAvatar name={patient.name}/><div className="patient-identity"><div><h1>{patient.name}</h1><span className="status-dot">Active patient</span></div><p>{[patient.species,patient.breed,patient.age].filter(Boolean).join(" · ")}</p><div className="patient-tags"><span>Client: {patient.owner}</span><span>ID: {patient.id}</span></div></div><div className="patient-actions">{children}</div></div></>;
}
