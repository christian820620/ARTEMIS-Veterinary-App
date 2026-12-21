export default function HighlightControls({ point, onChange }) {
  const highlight = point?.highlight;
  const update = changes => onChange({ ...point, highlight: { ...highlight, ...changes } });
  if (!highlight) return <button className="secondary-button" disabled={!point}
    onClick={() => update({ radius: .08, color: "#ff5038", opacity: .75 })}>Highlight surface</button>;
  return <div className="highlight">
    <label>Highlight radius · {Math.round(highlight.radius * 100)}% of model
      <input type="range" min=".02" max=".25" step=".01" value={highlight.radius}
        onChange={e => update({ radius: e.target.valueAsNumber })} /></label>
    <label>Highlight color<input type="color" value={highlight.color}
      onChange={e => update({ color: e.target.value })} /></label>
    <label>Highlight opacity · {Math.round(highlight.opacity * 100)}%
      <input type="range" min=".05" max="1" step=".05" value={highlight.opacity}
        onChange={e => update({ opacity: e.target.valueAsNumber })} /></label>
    <button className="secondary-button" onClick={() => onChange({ ...point, highlight: null })}>Remove highlight</button>
  </div>;
}
