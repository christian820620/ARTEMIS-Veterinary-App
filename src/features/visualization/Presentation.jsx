import { useEffect, useRef, useState } from "react";
import AnimalViewer from "./AnimalViewer";

export default function Presentation({ model, items, exit }) {
  const viewer = useRef();
  const panel = useRef();
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState("");
  const current = items[index];
  useEffect(() => {
    function changed() { setFullscreen(document.fullscreenElement === panel.current); }
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);
  async function toggle() {
    try {
      if (document.fullscreenElement === panel.current) await document.exitFullscreen();
      else await panel.current.requestFullscreen();
    } catch {
      setError("Fullscreen unavailable. You can continue presenting here.");
    }
  }
  return <section ref={panel} className="presentation">
    <header>
      <h2>{model.label}</h2>
      <button className="secondary-button" onClick={() => viewer.current?.reset()}>Reset camera</button>
      {document.fullscreenEnabled && <button className="secondary-button" onClick={toggle}>{fullscreen ? "Leave fullscreen" : "Fullscreen"}</button>}
      <button autoFocus className="primary-button" onClick={exit}>Exit Presentation Mode</button>
      {error && <span role="alert">{error}</span>}
    </header>
    <AnimalViewer model={model} ref={viewer} findings={items} active={current?.id}
      onFocus={id => setIndex(items.findIndex(item => item.id === id))} />
    <footer>
      <button className="secondary-button" disabled={items.length < 2}
        onClick={() => setIndex((index + items.length - 1) % items.length)}>Previous</button>
      <div aria-live="polite"><h2>Finding {current.number} of {items.length}</h2>
        <p>{current.owner || "Selected area"}</p></div>
      <button className="secondary-button" disabled={items.length < 2}
        onClick={() => setIndex((index + 1) % items.length)}>Next</button>
    </footer>
  </section>;
}
