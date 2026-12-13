import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "../components/Brand";
import { PetAvatar } from "../components/PetAvatar";
import { listPatients } from "../services/patients";
export default function Dashboard() {
  const navigate = useNavigate();
  const patients = listPatients();
  const featured = patients[0];
  return (
    <div className="content">
      <div className="welcome-row">
        <div><span className="eyebrow">Monday, June 16</span><h1>Good morning, Maya.</h1><p>Here’s what’s happening at Willow Creek today.</p></div>
        <button className="primary-button" onClick={() => navigate("/patients/" + featured.id + "/note")} type="button"><Icon name="plus" size={18} /> New clinical note</button>
      </div>
      <div className="stat-grid">
        <Stat icon="calendar" value={patients.filter(p => p.time).length} label="Scheduled visits" note="Demo schedule" tone="teal" />
        <Stat icon="users" value={patients.length} label="Patient records" note="Practice directory" tone="amber" />
        <Stat icon="note" value={patients.filter(p => p.note).length} label="Clinical notes" note="Patient-linked records" tone="blue" />
        <Stat icon="activity" value="1" label="Checked in" note="Cooper Williams" tone="purple" />
      </div>
      <div className="dashboard-grid">
        <section className="card schedule-card">
          <div className="card-heading"><div><h2>Today’s schedule</h2><p>Monday, June 16</p></div><button type="button" onClick={() => navigate("/patients")}>All patients <Icon name="chevron" size={15} /></button></div>
          <div className="schedule-list">
            {patients.filter(p => p.time).map((p, i) => <Appointment key={p.id} time={p.time} period={p.period} name={p.name} meta={p.breed + " · " + p.reason} status={p.status} active={i === 0} onClick={() => navigate("/patients/" + p.id)} />)}
          </div>
        </section>
        <div className="side-stack">
          <section className="card tasks-card">
            <div className="card-heading"><div><h2>My tasks</h2><p>Demo checklist</p></div></div>
            <Task done text="Review Cooper’s bloodwork" time="8:30 AM" />
            <Task text="Call Luna’s owner" time="Before 12 PM" />
            <Task text="Complete Milo’s notes" time="End of day" />
          </section>
          <section className="patient-spotlight">
            <div className="spotlight-top"><span>Patient spotlight</span><Icon name="heart" size={18} /></div>
            <div className="spotlight-body"><PetAvatar /><div><h3>Cooper</h3><p>Golden Retriever · 6 years</p><button type="button" onClick={() => navigate("/patients/" + featured.id)}>View record <Icon name="chevron" size={14} /></button></div></div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, value, label, note, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon name={icon} size={21} /></div><div><b>{value}</b><span>{label}</span><small>{note}</small></div></div>;
}

function Appointment({ time, period, name, meta, status, active, onClick }) {
  return <button className={`appointment ${active ? "featured" : ""}`} onClick={onClick} type="button"><div className="appt-time"><b>{time}</b><span>{period}</span></div>{active ? <PetAvatar small /> : <div className="pet-placeholder">{name.charAt(0)}</div>}<div className="appt-info"><b>{name}</b><span>{meta}</span></div><i className={active ? "checked" : ""}>{status}</i><Icon name="chevron" size={16} /></button>;
}

function Task({ text, time, done: initial }) {
  const [done, setDone] = useState(Boolean(initial));
  return <button aria-pressed={done} onClick={() => setDone(!done)} className={`task ${done ? "done" : ""}`} type="button"><span className="task-check">{done && <Icon name="check" size={13} strokeWidth={2.5} />}</span><div><b>{text}</b><small>{time}</small></div></button>;
}
