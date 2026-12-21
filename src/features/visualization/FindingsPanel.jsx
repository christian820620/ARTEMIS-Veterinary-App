export default function FindingsPanel({ findings, active, focus, hidden, setHidden, editing, edit, remove, approved, setApproved }) {
  return <section className="findings">
    <h3>Saved visual findings · {findings.length}</h3>
    {findings.map((item, i) => {
      const { id, title, description, severity } = item;
      const off = hidden.includes(id);
      return <article key={id} className={active === id ? "chosen" : ""}>
        <button aria-pressed={active === id} onClick={() => focus(id)}>{i + 1}. {title}</button>
        <button aria-label={`${off ? "Show" : "Hide"} ${title}`} disabled={editing} onClick={() => {
          setHidden(off ? hidden.filter(key => key !== id) : [...hidden, id]);
        }}>{off ? "Show" : "Hide"}</button>
        <button disabled={editing} aria-label={"Edit " + title} onClick={() => edit(item)}>Edit</button>
        <button disabled={editing} aria-label={"Delete " + title} onClick={() => remove(id)}>Delete</button>
        <label><input type="checkbox" checked={approved.includes(id)}
          onChange={e => setApproved(e.target.checked ? [...approved,id] : approved.filter(key => key !== id))} />
          Present {title}: {item.owner.trim() || "marker only · no owner explanation"}</label>
        <p>{description}{severity && " · " + severity}</p>
      </article>;
    })}
  </section>;
}
