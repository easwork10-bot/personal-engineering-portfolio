import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ProductTour } from "./ProductTour";
import { SnabbprovDemo } from "./SnabbprovDemo";
import type { ScenarioId } from "./scenario";
import "./product-tour.css";
export function SnabbprovDemoShell() {
  const [mode, setMode] = useState<"product" | "labs" | "explore">("product");
  const [lab, setLab] = useState<ScenarioId>("create-watcher");
  const [entry, setEntry] = useState(0);
  const openLab = (id: ScenarioId = "create-watcher") => {
    setLab(id);
    setEntry((n) => n + 1);
    setMode("labs");
  };
  return (
    <main className="sd-demo sd-shell">
      <header className="sd-header">
        <div className="sd-project-context">
          <Link to="/work">← Work / Snabbprov</Link>
          <span aria-hidden="true">/</span>
          <span>Interactive system</span>
        </div>
        <p>SNABBPROV</p>
        <h1>Interactive system demo</h1>
        <div className="sd-intro">
          Use a simplified Snabbprov product and follow each action through the system behind it.
        </div>
        <span>INTERACTIVE SIMULATION · NO LIVE BANKID OR TRAFIKVERKET REQUESTS</span>
      </header>
      <nav className="pt-modes" aria-label="Demo mode">
        {(
          [
            ["product", "Product Tour"],
            ["labs", "Engineering Labs"],
            ["explore", "Explore System"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            aria-current={mode === id ? "page" : undefined}
            onClick={() => {
              if (id === "labs") openLab(lab);
              else setMode(id);
            }}
          >
            {label}
          </button>
        ))}
      </nav>
      <p className="pt-mode-note">
        {mode === "product"
          ? "Your tour is preserved when you switch modes. Playback resumes on return."
          : mode === "labs"
            ? "Six experiments. Each Lab starts a fresh run; your Product Tour is preserved."
            : "Select a component to inspect its role and connections. No simulation is running."}
      </p>
      <ProductTour
        active={mode === "product"}
        onLab={openLab}
        onExplore={() => setMode("explore")}
      />
      {mode !== "product" && (
        <SnabbprovDemo
          key={`${mode}-${entry}`}
          embedded
          initialExplore={mode === "explore"}
          initialScenario={lab}
          onScenarioChange={setLab}
          onExplore={() => setMode("explore")}
        />
      )}
    </main>
  );
}
