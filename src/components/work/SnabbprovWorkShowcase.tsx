import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { ArrowUpRight, X } from "lucide-react";
import { useRef } from "react";
import { SnabbprovPreview } from "@/components/previews/BrowserPreview";
import { SNABBPROV } from "@/content/portfolio";
import { SnabbprovDataCards, SnabbprovIntegrationCards } from "./SnabbprovTechnicalCards";
import { SnabbprovWorkBackdrop, SnabbprovWorkFlow } from "./SnabbprovWorkDiagrams";
import "./snabbprov-work.css";

export function SnabbprovWorkShowcase() {
  const t = useCopy();
  const techStack = useRef<HTMLDialogElement>(null);
  const { name, itemId, category, exhibit } = SNABBPROV;

  return (
    <section className="sp-work" aria-labelledby="snabbprov-work-title">
      <SnabbprovWorkBackdrop />
      <div className="sp-work__canvas">
        <div className="sp-work__layout">
          <header className="sp-work__intro">
            <p className="sp-work__eyebrow">
              <span>{t(itemId)}</span>
              <span aria-hidden="true" />
              {t(category)}
            </p>
            <h1 id="snabbprov-work-title">
              {t(name)}
              <span aria-hidden="true">.</span>
            </h1>
            <p className="sp-work__subtitle">{t(exhibit.subtitle)}</p>
            <p className="sp-work__description">{t(exhibit.description)}</p>
            <div className="sp-work__actions">
              <LocalizedLink to="/work/snabbprov/demo" className="sp-work__cta sp-work__cta--demo">
                {t(t("View demo") + " ")}
                <ArrowUpRight size={18} aria-hidden="true" />
              </LocalizedLink>
              <button
                type="button"
                className="sp-work__cta"
                aria-haspopup="dialog"
                aria-controls="snabbprov-tech-stack"
                onClick={() => techStack.current?.showModal()}
              >
                {t("Tech stack")}
              </button>
            </div>
          </header>

          <div className="sp-work__preview">
            <SnabbprovPreview />
          </div>

          <aside className="sp-work__data" aria-label={t("Provider and data architecture")}>
            <SnabbprovDataCards />
          </aside>

          <aside
            className="sp-work__integrations"
            aria-label={t("Integration and infrastructure architecture")}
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
          <h2 id="snabbprov-tech-stack-title">{t("Snabbprov tech stack")}</h2>
          <form method="dialog">
            <button type="submit" aria-label={t("Close tech stack")}>
              <X size={22} aria-hidden="true" />
            </button>
          </form>
        </header>
        <p className="sp-work__stack-description">{t(SNABBPROV.description)}</p>
        <ul className="sp-work__stack-list" aria-label={t("Technologies")} role="list">
          {SNABBPROV.stack.map((technology) => (
            <li key={technology}>{t(technology)}</li>
          ))}
        </ul>
        <dl className="sp-work__implementation">
          {SNABBPROV.areas.map(([title, description]) => (
            <div key={title}>
              <dt>{t(title)}</dt>
              <dd>{t(description)}</dd>
            </div>
          ))}
        </dl>
      </dialog>
    </section>
  );
}
