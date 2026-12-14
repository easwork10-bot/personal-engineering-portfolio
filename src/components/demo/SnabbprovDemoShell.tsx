import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { ProductTour } from "./ProductTour";
import { useEffect, useRef, useState } from "react";
import "./snabbprov-demo.css";
import "./product-tour.css";
import "./demo-polish.css";
export function SnabbprovDemoShell() {
  const t = useCopy();
  const [started, setStarted] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!started) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [started]);

  return (
    <main className={started ? "sd-demo sd-shell sd-shell--started" : "sd-demo sd-shell"}>
      {started && (
        <header className="sd-header sd-exhibit-header">
          <nav className="sd-project-context" aria-label={t("Breadcrumb")}>
            <LocalizedLink to="/work" hash="snabbprov-work-title">
              Snabbprov
            </LocalizedLink>
            <span aria-hidden="true">/</span>
            <span>{t("Interactive demo")}</span>
          </nav>
          <h1 ref={heading} tabIndex={-1}>
            {t("Interactive system demo")}
          </h1>
          <div className="sd-intro">
            {t(
              "Use a simplified Snabbprov product and follow each action through the system behind it.",
            )}
          </div>
        </header>
      )}
      <ProductTour onStartedChange={setStarted} />
    </main>
  );
}
