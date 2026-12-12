import { FormEvent, ReactNode, useState } from "react";

type Page = "home" | "patients" | "note" | "messages";

const dogPhoto =
  "https://images.unsplash.com/photo-1693615775129-f2004d6e3e0b?crop=faces&fit=crop&h=400&w=400&q=85";

function Icon({
  name,
  size = 20,
  strokeWidth = 1.8,
}: {
  name: string;
  size?: number;
  strokeWidth?: number;
}) {
  const paths: Record<string, ReactNode> = {
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="7" r="4" />
        <path d="M2.5 21v-2a6.5 6.5 0 0 1 13 0v2M16 4.5a4 4 0 0 1 0 7.5M18 15a6 6 0 0 1 3.5 5.5" />
      </>
    ),
    note: (
      <>
        <path d="M5 3h10l4 4v14H5z" />
        <path d="M15 3v5h5M8 12h8M8 16h6" />
      </>
    ),
    message: (
      <>
        <path d="M4 5h16v12H8l-4 4z" />
        <path d="M8 9h8M8 13h5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18" />
      </>
    ),
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    down: <path d="m6 9 6 6 6-6" />,
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />,
    weight: <><path d="M5 8h14l2 13H3z" /><path d="M9 8a3 3 0 0 1 6 0M12 12v4M9.5 13.5 12 12" /></>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></>,
    clip: <path d="m21.4 11.6-8.9 8.9a6 6 0 0 1-8.5-8.5l9.5-9.5a4 4 0 0 1 5.7 5.7l-9.6 9.6a2 2 0 0 1-2.8-2.8l8.9-8.9" />,
    logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M15 3h6v18h-6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    activity: <><path d="M3 12h4l2-7 4 14 2-7h6" /></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  };

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    >
      {paths[name]}
    </svg>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <div className="brand">
      <div className="brand-mark"><Icon name="heart" size={21} strokeWidth={2.3} /></div>
      <div className={light ? "brand-type light" : "brand-type"}>
        <b>ARTEMIS</b>
        <span>Veterinary care</span>
      </div>
    </div>
  );
}

function Login({ onLogin }: { onLogin: () => void }) {
  const [show, setShow] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onLogin();
  };

  return (
    <main className="login-shell">
      <section className="login-visual">
        <Brand light />
        <div className="login-message">
          <span className="eyebrow light">Care, beautifully coordinated</span>
          <h1>More time for the patients who matter.</h1>
          <p>One calm workspace for records, clinical notes, and client communication.</p>
        </div>
        <div className="login-quote">
          <div className="quote-mark">“</div>
          <p>Pawline gives our team a clear view of every patient, every day.</p>
          <span>Dr. Maya Chen · Willow Creek Animal Hospital</span>
        </div>
      </section>
      <section className="login-form-wrap">
        <form className="login-form" onSubmit={submit}>
          <div className="mobile-brand"><Brand /></div>
          <span className="eyebrow">Welcome back</span>
          <h2>Sign in to ARTEMIS</h2>
          <p className="muted">Enter your practice account details to continue.</p>
          <label>
            <span>Email address</span>
            <input type="email" required />
          </label>
          <label>
            <span>Password</span>
            <div className="password-field">
              <input type={show ? "text" : "password"} required />
              <button type="button" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
            </div>
          </label>
          <div className="form-row">
            <label className="check-label"><input type="checkbox" defaultChecked /> Keep me signed in</label>
            <button className="text-button" type="button">Forgot password?</button>
          </div>
          <button className="primary-button login-button" type="submit">Sign in</button>
          <p className="demo-hint">Demo account is ready — just select <b>Sign in</b>.</p>
        </form>
        <p className="form-footer">Need help? <button type="button">Contact support</button></p>
      </section>
    </main>
  );
}

const navItems: { id: Page; label: string; icon: string }[] = [
  { id: "home", label: "Overview", icon: "home" },
  { id: "patients", label: "Patients", icon: "users" },
  { id: "note", label: "Clinical notes", icon: "note" },
  { id: "messages", label: "Messages", icon: "message" },
];

function Sidebar({
  page,
  setPage,
  onLogout,
  open,
}: {
  page: Page;
  setPage: (page: Page) => void;
  onLogout: () => void;
  open: boolean;
}) {
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <Brand light />
      <nav>
        <span className="nav-label">Workspace</span>
        {navItems.map((item) => (
          <button
            className={page === item.id ? "nav-item active" : "nav-item"}
            key={item.id}
            onClick={() => setPage(item.id)}
            type="button"
          >
            <Icon name={item.icon} size={19} />
            <span>{item.label}</span>
            {item.id === "messages" && <i>3</i>}
          </button>
        ))}
      </nav>
      <div className="sidebar-practice">
        <div className="practice-icon">WC</div>
        <div><b>Willow Creek</b><span>Animal Hospital</span></div>
        <Icon name="dots" size={18} />
      </div>
      <button className="logout" onClick={onLogout} type="button">
        <Icon name="logout" size={18} /> Sign out
      </button>
    </aside>
  );
}

function Topbar({
  title,
  onMenu,
}: {
  title: string;
  onMenu: () => void;
}) {
  return (
    <header className="topbar">
      <button className="mobile-menu" onClick={onMenu} type="button" aria-label="Open navigation">
        <Icon name="menu" />
      </button>
      <div className="page-title"><span>Willow Creek Animal Hospital</span><b>{title}</b></div>
      <div className="top-actions">
        <label className="global-search"><Icon name="search" size={18} /><input placeholder="Search patients..." /></label>
        <button className="icon-button notification" type="button"><Icon name="bell" size={20} /><i /></button>
        <div className="profile">
          <div className="avatar">MC</div>
          <div><b>Dr. Maya Chen</b><span>Veterinarian</span></div>
          <Icon name="down" size={15} />
        </div>
      </div>
    </header>
  );
}

function PetAvatar({ small = false }: { small?: boolean }) {
  return <img className={small ? "pet-avatar small" : "pet-avatar"} src={dogPhoto} alt="Golden retriever named Cooper" />;
}

function Home({ go }: { go: (page: Page) => void }) {
  return (
    <div className="content">
      <div className="welcome-row">
        <div><span className="eyebrow">Monday, June 16</span><h1>Good morning, Maya.</h1><p>Here’s what’s happening at Willow Creek today.</p></div>
        <button className="primary-button" onClick={() => go("note")} type="button"><Icon name="plus" size={18} /> New clinical note</button>
      </div>
      <div className="stat-grid">
        <Stat icon="calendar" value="8" label="Appointments today" note="Next at 9:30 AM" tone="teal" />
        <Stat icon="note" value="3" label="Notes to complete" note="2 from yesterday" tone="amber" />
        <Stat icon="message" value="5" label="Unread messages" note="3 need a reply" tone="blue" />
        <Stat icon="activity" value="2" label="Lab results ready" note="Review when available" tone="purple" />
      </div>
      <div className="dashboard-grid">
        <section className="card schedule-card">
          <div className="card-heading"><div><h2>Today’s schedule</h2><p>Monday, June 16</p></div><button type="button">View calendar <Icon name="chevron" size={15} /></button></div>
          <div className="schedule-list">
            <Appointment time="9:30" period="AM" name="Cooper Williams" meta="Golden Retriever · Annual wellness" status="Checked in" active onClick={() => go("patients")} />
            <Appointment time="10:15" period="AM" name="Luna Patel" meta="Domestic Shorthair · Vaccination" status="Upcoming" />
            <Appointment time="11:00" period="AM" name="Milo Thompson" meta="Cavapoo · Skin irritation" status="Upcoming" />
            <Appointment time="1:30" period="PM" name="Pepper Greene" meta="French Bulldog · Follow-up" status="Confirmed" />
          </div>
        </section>
        <div className="side-stack">
          <section className="card tasks-card">
            <div className="card-heading"><div><h2>My tasks</h2><p>3 due today</p></div><button className="round-add" type="button"><Icon name="plus" size={17} /></button></div>
            <Task done text="Review Cooper’s bloodwork" time="8:30 AM" />
            <Task text="Call Luna’s owner" time="Before 12 PM" />
            <Task text="Complete Milo’s notes" time="End of day" />
          </section>
          <section className="patient-spotlight">
            <div className="spotlight-top"><span>Patient spotlight</span><Icon name="heart" size={18} /></div>
            <div className="spotlight-body"><PetAvatar /><div><h3>Cooper</h3><p>Golden Retriever · 6 years</p><button type="button" onClick={() => go("patients")}>View record <Icon name="chevron" size={14} /></button></div></div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, value, label, note, tone }: { icon: string; value: string; label: string; note: string; tone: string }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon name={icon} size={21} /></div><div><b>{value}</b><span>{label}</span><small>{note}</small></div></div>;
}

function Appointment({ time, period, name, meta, status, active, onClick }: { time: string; period: string; name: string; meta: string; status: string; active?: boolean; onClick?: () => void }) {
  return <button className={`appointment ${active ? "featured" : ""}`} onClick={onClick} type="button"><div className="appt-time"><b>{time}</b><span>{period}</span></div>{active ? <PetAvatar small /> : <div className="pet-placeholder">{name.charAt(0)}</div>}<div className="appt-info"><b>{name}</b><span>{meta}</span></div><i className={active ? "checked" : ""}>{status}</i><Icon name="chevron" size={16} /></button>;
}

function Task({ text, time, done }: { text: string; time: string; done?: boolean }) {
  return <button className={`task ${done ? "done" : ""}`} type="button"><span className="task-check">{done && <Icon name="check" size={13} strokeWidth={2.5} />}</span><div><b>{text}</b><small>{time}</small></div></button>;
}

function PatientHeader({ onNote }: { onNote: () => void }) {
  return (
    <div className="patient-header card">
      <PetAvatar />
      <div className="patient-identity"><div><h1>Cooper Williams</h1><span className="status-dot">Active patient</span></div><p>Golden Retriever · Male, neutered · 6 years 4 months</p><div className="patient-tags"><span>Client: Jamie Williams</span><span>Patient ID: P-10482</span></div></div>
      <div className="patient-actions"><button className="secondary-button" type="button"><Icon name="message" size={17} /> Message client</button><button className="primary-button" onClick={onNote} type="button"><Icon name="plus" size={17} /> New note</button></div>
    </div>
  );
}

function Patients({ onNote }: { onNote: () => void }) {
  return (
    <div className="content">
      <div className="breadcrumbs"><span>Patients</span><Icon name="chevron" size={13} /><b>Cooper Williams</b></div>
      <PatientHeader onNote={onNote} />
      <div className="patient-grid">
        <div className="patient-main">
          <section className="card patient-section">
            <div className="card-heading"><div><h2>Health summary</h2><p>Updated today at 8:24 AM</p></div><button type="button">Edit details</button></div>
            <div className="health-grid">
              <Health icon="weight" label="Weight" value="31.4 kg" note="+0.6 kg since Dec" />
              <Health icon="heart" label="Heart rate" value="88 bpm" note="Within normal range" />
              <Health icon="activity" label="Temperature" value="38.4 °C" note="Within normal range" />
            </div>
          </section>
          <section className="card patient-section">
            <div className="card-heading"><div><h2>Recent activity</h2><p>Visits, notes, and results</p></div><button type="button">View all</button></div>
            <Timeline date="Today" title="Annual wellness examination" copy="Physical exam completed. Blood sample collected for senior wellness panel." tag="Clinical note" />
            <Timeline date="Dec 12, 2024" title="Senior wellness panel" copy="CBC and chemistry values within expected ranges." tag="Lab result" />
            <Timeline date="Jun 14, 2024" title="Annual vaccinations" copy="DA2PP and Bordetella administered. No adverse reaction." tag="Treatment" />
          </section>
        </div>
        <aside className="patient-aside">
          <section className="card compact-card"><h2>Care details</h2><dl><div><dt>Primary clinician</dt><dd>Dr. Maya Chen</dd></div><div><dt>Last visit</dt><dd>December 12, 2024</dd></div><div><dt>Next due</dt><dd>June 16, 2026</dd></div></dl></section>
          <section className="card compact-card"><div className="card-heading"><h2>Alerts</h2><button type="button"><Icon name="plus" size={16} /></button></div><div className="alert-item"><span>!</span><div><b>Food sensitivity</b><p>Chicken-based diets</p></div></div><div className="alert-item neutral"><span>Rx</span><div><b>Current medication</b><p>Apoquel 16 mg, once daily</p></div></div></section>
        </aside>
      </div>
    </div>
  );
}

function Health({ icon, label, value, note }: { icon: string; label: string; value: string; note: string }) {
  return <div className="health-item"><span><Icon name={icon} size={20} /></span><div><small>{label}</small><b>{value}</b><p>{note}</p></div></div>;
}

function Timeline({ date, title, copy, tag }: { date: string; title: string; copy: string; tag: string }) {
  return <div className="timeline-item"><div className="timeline-marker"><span /></div><div className="timeline-content"><small>{date}</small><div><b>{title}</b><i>{tag}</i></div><p>{copy}</p></div><Icon name="chevron" size={16} /></div>;
}

function ClinicalNote() {
  const [saved, setSaved] = useState(false);
  const save = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };
  return (
    <div className="content note-page">
      <div className="note-title-row"><div><div className="breadcrumbs"><span>Clinical notes</span><Icon name="chevron" size={13} /><b>New note</b></div><h1>Annual wellness examination</h1><p>Started today at 9:42 AM</p></div><div><button className="secondary-button" onClick={save} type="button">{saved ? <><Icon name="check" size={17} /> Saved</> : "Save draft"}</button><button className="primary-button" onClick={save} type="button">Complete note</button></div></div>
      <div className="note-layout">
        <main className="card note-editor">
          <div className="note-patient"><PetAvatar small /><div><b>Cooper Williams</b><span>Golden Retriever · 6 years · 31.4 kg</span></div><button type="button">View patient <Icon name="chevron" size={14} /></button></div>
          <NoteField title="Subjective" hint="History and client observations"><textarea defaultValue={"Cooper presents for his annual wellness examination. Owner reports he is doing well at home with normal appetite and energy. Mild seasonal itching has improved on current medication."} /></NoteField>
          <NoteField title="Objective" hint="Examination findings">
            <div className="vitals"><label>Weight<input defaultValue="31.4 kg" /></label><label>Temperature<input defaultValue="38.4 °C" /></label><label>Heart rate<input defaultValue="88 bpm" /></label><label>Respiratory rate<input defaultValue="24 rpm" /></label></div>
            <textarea defaultValue={"Bright, alert, and responsive. BCS 5/9. Eyes and ears clear. Heart and lungs auscultate normally. Abdomen soft and non-painful. Mild dental tartar."} />
          </NoteField>
          <NoteField title="Assessment" hint="Diagnosis and clinical impression"><textarea defaultValue={"Healthy adult dog. Mild dental calculus. Atopic dermatitis currently well controlled."} /></NoteField>
          <NoteField title="Plan" hint="Treatment and follow-up"><textarea defaultValue={"Senior wellness panel submitted. Continue Apoquel 16 mg once daily. Recommend dental prophylaxis within 6 months. Return in 12 months or sooner if concerns arise."} /></NoteField>
        </main>
        <aside className="note-aside">
          <section className="card compact-card"><h2>Note details</h2><dl><div><dt>Clinician</dt><dd>Dr. Maya Chen</dd></div><div><dt>Appointment</dt><dd>Jun 16 · 9:30 AM</dd></div><div><dt>Type</dt><dd>Wellness exam</dd></div></dl></section>
          <section className="card compact-card shortcuts"><h2>Quick insert</h2>{["Normal physical exam", "Vaccine protocol", "Dental grading", "Discharge instructions"].map((x) => <button type="button" key={x}><Icon name="plus" size={15} />{x}</button>)}</section>
        </aside>
      </div>
    </div>
  );
}

function NoteField({ title, hint, children }: { title: string; hint: string; children: ReactNode }) {
  return <section className="note-field"><div><h2>{title}</h2><span>{hint}</span></div>{children}</section>;
}

const conversations = [
  { initials: "JW", name: "Jamie Williams", pet: "Cooper", preview: "Thank you! We’ll keep an eye on him.", time: "9:14 AM", unread: true },
  { initials: "AP", name: "Aisha Patel", pet: "Luna", preview: "Would tomorrow afternoon work?", time: "Yesterday", unread: true },
  { initials: "TG", name: "Theo Greene", pet: "Pepper", preview: "The medication is helping a lot.", time: "Yesterday", unread: false },
  { initials: "ST", name: "Sofia Thompson", pet: "Milo", preview: "I’ve attached a photo of the area.", time: "Jun 14", unread: true },
];

function Messages() {
  const [selected, setSelected] = useState(0);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim()) {
      setSent([...sent, draft.trim()]);
      setDraft("");
    }
  };
  const current = conversations[selected];
  return (
    <div className="messages-page card">
      <aside className="conversation-list">
        <div className="messages-heading"><div><h1>Messages</h1><span>3 unread</span></div><button className="round-add" type="button"><Icon name="plus" size={18} /></button></div>
        <label className="message-search"><Icon name="search" size={17} /><input placeholder="Search conversations" /></label>
        <div className="filter-tabs"><button className="active" type="button">All</button><button type="button">Unread</button></div>
        {conversations.map((item, index) => <button className={`conversation ${selected === index ? "active" : ""}`} onClick={() => setSelected(index)} type="button" key={item.name}><div className="client-avatar">{item.initials}</div><div><div><b>{item.name}</b><time>{item.time}</time></div><span>Re: {item.pet}</span><p>{item.preview}</p></div>{item.unread && <i />}</button>)}
      </aside>
      <section className="chat">
        <header className="chat-header"><div className="client-avatar large">{current.initials}</div><div><h2>{current.name}</h2><button type="button">Pet: {current.pet} <Icon name="chevron" size={13} /></button></div><button className="icon-button" type="button"><Icon name="dots" size={20} /></button></header>
        <div className="chat-body">
          <div className="date-divider"><span>Today</span></div>
          <div className="bubble theirs"><p>Hi Dr. Chen, Cooper seems a little tired after his visit. Is that normal after having blood drawn?</p><span>8:47 AM</span></div>
          <div className="bubble ours"><p>Hi Jamie! A little tiredness can be normal after a busy clinic visit. Let him rest today and make sure he has access to water. If he seems unusually lethargic or won’t eat by this evening, please let us know.</p><span>9:02 AM · Read</span></div>
          <div className="bubble theirs"><p>Thank you! We’ll keep an eye on him.</p><span>9:14 AM</span></div>
          {sent.map((message, index) => <div className="bubble ours" key={`${message}-${index}`}><p>{message}</p><span>Just now</span></div>)}
        </div>
        <form className="composer" onSubmit={submit}><button type="button" aria-label="Attach a file"><Icon name="clip" size={20} /></button><input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={`Message ${current.name.split(" ")[0]}...`} /><button className="send-button" type="submit" aria-label="Send message"><Icon name="send" size={18} /></button></form>
      </section>
    </div>
  );
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState<Page>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;
  const titles: Record<Page, string> = { home: "Overview", patients: "Patient record", note: "Clinical note", messages: "Client messages" };
  const go = (next: Page) => { setPage(next); setMenuOpen(false); };
  return (
    <div className="app-shell">
      <Sidebar page={page} setPage={go} onLogout={() => setLoggedIn(false)} open={menuOpen} />
      {menuOpen && <button className="menu-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close navigation" type="button" />}
      <div className="main-area">
        <Topbar title={titles[page]} onMenu={() => setMenuOpen(!menuOpen)} />
        {page === "home" && <Home go={go} />}
        {page === "patients" && <Patients onNote={() => go("note")} />}
        {page === "note" && <ClinicalNote />}
        {page === "messages" && <Messages />}
      </div>
    </div>
  );
}
