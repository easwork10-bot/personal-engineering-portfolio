import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { GITHUB_URL } from "@/components/navigation/Header";

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-background">
      <div className="container-edit pt-14 pb-20 md:pt-24 md:pb-32">
        <div className="label-mono flex justify-between text-muted-foreground">
          <span>
            <span className="text-primary">00</span> / Portfolio / 2026
          </span>
          <span className="hidden md:inline">Index — 06 chapters</span>
        </div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
          className="display-xl mt-12 md:mt-20"
        >
          Software engineer
          <span className="text-primary">/</span>
          <br />
          <span className="text-muted-foreground">Computer science</span>
        </motion.h1>

        <div className="mt-14 grid gap-12 border-t pt-8 md:mt-24 md:grid-cols-12">
          <p className="font-display text-2xl leading-snug tracking-tight md:col-span-6 md:text-3xl">
            I build software products, AI learning systems and technical infrastructure.
          </p>
          <div className="flex flex-col gap-3 md:col-span-3 md:col-start-8">
            <Link
              to="/"
              hash="work"
              className="label-mono group flex items-center justify-between rounded-xs bg-foreground px-5 py-4 text-[12px] text-background transition-colors hover:bg-primary"
            >
              Explore work <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="label-mono flex items-center justify-between rounded-xs border px-5 py-4 text-[12px] hover:border-foreground"
            >
              GitHub <span>↗</span>
            </a>
          </div>
          <dl className="label-mono space-y-3 md:col-span-2 md:col-start-11">
            {[
              ["Base", "Sweden"],
              ["Focus", "Software · AI · Systems"],
              ["Status", "Building"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="mt-0.5 flex items-center gap-2">
                  {k === "Status" && <span className="h-1.5 w-1.5 bg-primary" />}
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
