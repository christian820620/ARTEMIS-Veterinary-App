import { Heart } from "lucide-react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

function DevelopmentScreen() {
  return (
    <main className="development-screen">
      <header className="brand" aria-label="ARTEMIS">
        <span className="brand-mark">
          <Heart aria-hidden="true" size={21} strokeWidth={2.3} />
        </span>
        <span className="brand-type">
          <strong>ARTEMIS</strong>
          <span>Veterinary Visualization</span>
        </span>
      </header>

      <section className="welcome-card" aria-labelledby="page-title">
        <p className="eyebrow">Development foundation</p>
        <h1 id="page-title">ARTEMIS Veterinary Visualization</h1>
        <p className="welcome-copy">
          A frontend workspace for veterinary patient support and interactive
          animal visualization.
        </p>

        <div className="environment-status" role="status">
          <span className="status-indicator" aria-hidden="true" />
          <span>Frontend environment initialized</span>
        </div>

        <p className="temporary-note">
          Temporary development screen. Patient data and backend services are
          not connected.
        </p>
      </section>

      <footer className="screen-footer">
        ARTEMIS Veterinary Visualization
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DevelopmentScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
