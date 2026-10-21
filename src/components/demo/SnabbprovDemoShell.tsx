import { Link } from "@tanstack/react-router";
import { ProductTour } from "./ProductTour";
import "./snabbprov-demo.css";
import "./product-tour.css";
import "./demo-polish.css";
export function SnabbprovDemoShell() {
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
      </header>
      <ProductTour />
    </main>
  );
}
