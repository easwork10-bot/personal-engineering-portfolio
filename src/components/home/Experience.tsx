import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/typography";
import { EXPERIENCE, SECTIONS } from "@/content/portfolio";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-14 bg-graphite text-graphite-foreground">
      <div className="container-edit py-24 md:py-32">
        <Reveal>
          <SectionLabel index={SECTIONS.experience.sectionId} tone="inverse">
            Experience
          </SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-12 border-t border-line-dark">
            {EXPERIENCE.map((r) => (
              <li
                key={r.org}
                className="group grid gap-6 border-b border-line-dark py-10 md:grid-cols-12"
              >
                <span className="label-mono text-primary md:col-span-3">
                  {r.itemId} / {r.when}
                </span>
                <div className="md:col-span-4">
                  <div className="font-display text-4xl font-medium tracking-tight transition-transform group-hover:translate-x-1 md:text-6xl">
                    {r.org}
                  </div>
                  <div className="label-mono mt-3 text-graphite-foreground/60">{r.role}</div>
                </div>
                <ol className="md:col-span-5">
                  {r.points.map((p, i) => (
                    <li
                      key={p}
                      className="grid grid-cols-[36px_1fr] border-t border-line-dark py-3 first:border-t-0 first:pt-0"
                    >
                      <span className="label-mono text-graphite-foreground/40">0{i + 1}</span>
                      <span className="text-lg leading-snug">{p}</span>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
