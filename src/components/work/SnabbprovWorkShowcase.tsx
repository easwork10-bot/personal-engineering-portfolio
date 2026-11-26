import { Link } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";
import { useRef } from "react";
import { SnabbprovPreview } from "@/components/previews/BrowserPreview";
import { SNABBPROV } from "@/content/portfolio";
import { SnabbprovDataCards, SnabbprovIntegrationCards } from "./SnabbprovTechnicalCards";
import { SnabbprovWorkBackdrop, SnabbprovWorkFlow } from "./SnabbprovWorkDiagrams";
import "./snabbprov-work.css";

export function SnabbprovWorkShowcase() {
  const techStack = useRef<HTMLDialogElement>(null);
  const { name, sectionId, category, exhibit } = SNABBPROV;

  return (
    <section className="sp-work" aria-labelledby="snabbprov-work-title">
      <SnabbprovWorkBackdrop />
      <div className="sp-work__canvas">
        <div className="sp-work__layout">
          <header className="sp-work__intro">
            <p className="sp-work__eyebrow">
              <span>{sectionId}</span>
              <span aria-hidden="true" />
              Work / {category}
            </p>
            <h1 id="snabbprov-work-title">
              {name}
              <span aria-hidden="true">.</span>
            </h1>
            <p className="sp-work__subtitle">{exhibit.subtitle}</p>
            <p className="sp-work__description">{exhibit.description}</p>
            <div className="sp-work__actions">
              <Link to="/work/snabbprov/demo" className="sp-work__cta sp-work__cta--demo">
                View demo <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="sp-work__cta"
                aria-haspopup="dialog"
                aria-controls="snabbprov-tech-stack"
                onClick={() => techStack.current?.showModal()}
              >
                Tech stack
              </button>
            </div>
          </header>

          <div className="sp-work__preview">
            <SnabbprovPreview />
          </div>

          <aside className="sp-work__data" aria-label="Provider and data architecture">
            <SnabbprovDataCards />
          </aside>

          <aside
            className="sp-work__integrations"
            aria-label="Integration and infrastructure architecture"
          >
            <SnabbprovIntegrationCards />
          </aside>
        </div>

        <SnabbprovWorkFlow />
      </div>

      <dialog
        ref={techStack}
        id="snabbprov-tech-stack"
        className="sp-work__stack"
        aria-labelledby="snabbprov-tech-stack-title"
      >
        <header className="sp-work__stack-header">
          <h2 id="snabbprov-tech-stack-title">Snabbprov tech stack</h2>
          <form method="dialog">
            <button type="submit" aria-label="Close tech stack">
              <X size={22} aria-hidden="true" />
            </button>
          </form>
        </header>
        <p className="sp-work__stack-description">{SNABBPROV.description}</p>
        <ul className="sp-work__stack-list" aria-label="Technologies" role="list">
          {SNABBPROV.stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <dl className="sp-work__implementation">
          {SNABBPROV.areas.map(([title, description]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </dialog>
    </section>
  );
}
