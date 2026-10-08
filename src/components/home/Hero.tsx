import { AmbientGeometry } from "@/components/geometry/AmbientGeometry";
import { EngineeringMarginalia } from "@/components/decor/EngineeringMarginalia";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { PERSON, SECTIONS } from "@/content/portfolio";

export function Hero() {
  const reduce = useReducedMotion();
  const [first, last] = PERSON.name.split(" ");
  return (
    <section className="relative bg-background">
      <AmbientGeometry variant="hero" />
      <EngineeringMarginalia variant="home" />
      <div className="relative container-edit pt-14 pb-20 md:pt-24 md:pb-32">
        <div className="label-mono flex justify-between text-muted-foreground">
          <span>
            <span className="text-primary">{SECTIONS.root.sectionId}</span> / Portfolio / 2026
          </span>
          <span className="hidden md:inline">
            Index — Work · Academic · Lab · Experience · About
          </span>
        </div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
          className="display-xl mt-12 md:mt-20"
        >
          {first}
          <span className="text-primary">/</span>
          <br />
          <span className="text-muted-foreground">{last}</span>
        </motion.h1>

        <div className="mt-14 grid gap-12 border-t pt-8 md:mt-24 md:grid-cols-12">
          <p className="font-display text-2xl leading-snug tracking-tight md:col-span-6 md:text-3xl">
            Software engineer building full-stack products, AI agent tooling, geospatial systems and
            self-hosted infrastructure.
          </p>
          <div className="flex flex-col gap-3 md:col-span-3 md:col-start-8">
            <Link
              to="/work"
              className="label-mono group flex items-center justify-between rounded-xs bg-foreground px-5 py-4 text-[12px] text-background transition-colors hover:bg-primary"
            >
              Explore work <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/lab"
              className="label-mono flex items-center justify-between rounded-xs border px-5 py-4 text-[12px] hover:border-foreground"
            >
              Enter the lab <span>→</span>
            </Link>
          </div>
          <dl className="label-mono space-y-3 md:col-span-2 md:col-start-11">
            {[
              ["Degree", "Computer Science"],
              ["University", "Gävle"],
              ["Focus", "Software · AI · GIS · Infra"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
