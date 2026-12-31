import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState("Checking backend…");

  useEffect(() => {
    fetch("/api/health")
      .then((response) => {
        if (!response.ok) throw new Error("API unavailable");
        return response.json();
      })
      .then((data) => setStatus(data.message))
      .catch(() => setStatus("Backend not connected yet"));
  }, []);

  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="/" aria-label="CivicVerse home">
          <span className="brand-mark">C</span>
          CivicVerse
        </a>
        <span className="status"><span className="status-dot" /> Starter workspace</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">YOUR COMMUNITY. YOUR VOICE.</p>
        <h1>Welcome to <span>CivicVerse.</span></h1>
        <p className="intro">
          A space to connect people, ideas, and civic action. Your project
          foundation is ready—let’s build something meaningful.
        </p>
        <div className="api-card">
          <span className="api-label">BACKEND CONNECTION</span>
          <strong>{status}</strong>
        </div>
      </section>

      <footer>© {new Date().getFullYear()} CivicVerse</footer>
    </main>
  );
}
