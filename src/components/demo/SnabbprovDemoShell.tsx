import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ProductTour } from "./ProductTour";
import { SnabbprovDemo } from "./SnabbprovDemo";
import type { ScenarioId } from "./scenario";
import "./product-tour.css";
import "./demo-polish.css";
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
      <header className="sd-header sd-exhibit-header">
        <nav className="sd-project-context" aria-label="Breadcrumb">
          <Link to="/work">Work</Link>
          <span aria-hidden="true">/</span>
          <span>Snabbprov</span>
        </nav>
        <h1>
          <span>Snabbprov</span>
          Interactive system demo
        </h1>
        <div className="sd-intro">
          Use a simplified Snabbprov product and follow each action through the system behind it.
        </div>
        <p className="sd-sim-notice">
          <strong>Interactive simulation</strong>
          <span>No live BankID or Trafikverket requests.</span>
        </p>
      </header>
      <nav className="pt-modes" aria-label="Demo mode">
        {(
          [
            ["product", "Product Tour", "01"],
            ["labs", "Engineering Labs", "02"],
            ["explore", "Explore System", "03"],
          ] as const
        ).map(([id, label, n]) => (
          <button
            key={id}
            aria-current={mode === id ? "page" : undefined}
            onClick={() => {
              if (id === "labs") openLab(lab);
              else setMode(id);
            }}
          >
            <small aria-hidden="true">{n}</small>
            {label}
          </button>
        ))}
      </nav>
      <p className="pt-mode-note">
        {mode === "product"
          ? "Your tour is kept when you switch modes."
          : mode === "labs"
            ? "Six experiments. Each starts a fresh run; your Product Tour is kept."
            : "Select a component to inspect its role and connections."}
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
