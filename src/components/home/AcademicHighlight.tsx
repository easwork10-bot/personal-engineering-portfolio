import { KineticEdge } from "@/components/motion/KineticEdge";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/typography";
import { ThesisFrame } from "@/components/previews/ThesisFrame";
import { THESIS } from "@/content/portfolio";

export function AcademicHighlight() {
  return (
    <section id="academic" className="relative scroll-mt-14 overflow-hidden bg-surface">
      <KineticEdge variant="academic-left" />
      <KineticEdge variant="academic-right" />
      <div className="container-edit relative z-[1] grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-6">
          <SectionLabel index="02" tone="academic">
            Academic / Featured research
          </SectionLabel>
          <h2 className="display-md mt-6">
            Making coordinate <span className="text-academic">uncertainty visible.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{THESIS.summary}</p>
          <dl className="mt-10 grid grid-cols-2 border-t md:grid-cols-4">
            {THESIS.meta.map(([k, v]) => (
              <div key={k} className="border-b py-4 pr-3">
                <dt className="label-mono text-muted-foreground">{k}</dt>
                <dd className="mt-1 font-display text-xl tracking-tight">{v}</dd>
              </div>
            ))}
          </dl>
          <Link to="/academic" className="label-mono group mt-10 inline-flex items-center gap-3 border-b-2 border-academic pb-1 text-[12px]">
            Academic archive <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-5 md:col-start-8 md:pt-10">
          <div className="label-mono mb-3 text-academic">{THESIS.title}</div>
          <ThesisFrame />
        </Reveal>
      </div>
    </section>
  );
}
