import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { AmbientGeometry } from "@/components/geometry/AmbientGeometry";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useState } from "react";
import { PERSON, SECTIONS } from "@/content/portfolio";
import "./hero.css";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Hero() {
  const t = useCopy();
  const reduce = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  const [first, last] = PERSON.name.split(" ");

  useIsomorphicLayoutEffect(() => {
    setHydrated(true);
  }, []);

  const reveal = hydrated && reduce !== true;

  return (
    <section className="hero-section">
      <AmbientGeometry variant="hero" />
      <div className="hero-content">
        <div className="hero-meta label-mono">
          <span className="hero-meta-edition">
            <span className="text-primary">{SECTIONS.root.sectionId}</span>{" "}
            {t("/ Portfolio / 2026")}
          </span>
          <span className="hero-meta-index">
            {t("Index — Work — Academic — Lab — Experience — About")}
          </span>
        </div>

        <motion.h1
          initial={reveal ? { opacity: 0, y: 24 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
          className="hero-title display-xl"
        >
          {t(first)}
          <span className="text-primary">/</span>
          <br />
          <span className="text-muted-foreground">{t(last)}</span>
        </motion.h1>

        <div className="hero-divider" aria-hidden="true">
          <span />
        </div>

        <div className="hero-summary">
          <p className="hero-intro font-display">{t(PERSON.introduction)}</p>
          <div className="hero-actions">
            <LocalizedLink to="/work" className="hero-cta hero-cta-primary label-mono">
              {t(t("Explore work") + " ")}
              <span aria-hidden="true">→</span>
            </LocalizedLink>
            <LocalizedLink to="/lab" className="hero-cta hero-cta-secondary label-mono">
              {t(t("Enter the lab") + " ")}
              <span aria-hidden="true">→</span>
            </LocalizedLink>
          </div>
          <dl className="hero-facts label-mono">
            {[
              ["Degree", "Computer Science"],
              ["University", "Gävle"],
              ["Focus", "Software · AI · GIS · Infra"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted-foreground">{t(k)}</dt>
                <dd className="mt-0.5">{t(v)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
