import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/typography";

type Row = { when: string; org: string; role: string; stack: string };

const ROWS: Row[] = [
  { when: "2025—26", org: "Logiplan", role: "Mobile + backend", stack: "Flutter / ASP.NET Core / Azure" },
  { when: "2026", org: "Lantmäteriet", role: "Bachelor thesis", stack: "3D visualization / coordinate uncertainty" },
  { when: "Project", org: "NorthPath", role: "System integration", stack: "Azure Service Bus / SQL Server / CI" },
];

function ExperienceRow({ r }: { r: Row }) {
  return (
    <li className="group grid gap-2 border-b border-line-dark py-8 md:grid-cols-12 md:items-baseline md:gap-6">
      <span className="label-mono text-primary md:col-span-2">{r.when}</span>
      <span className="font-display text-3xl font-medium tracking-tight transition-transform group-hover:translate-x-1 md:col-span-4 md:text-5xl">
        {r.org}
      </span>
      <span className="label-mono md:col-span-2">{r.role}</span>
      <span className="label-mono text-graphite-foreground/60 md:col-span-4 md:text-right">{r.stack}</span>
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-14 bg-graphite text-graphite-foreground">
      <div className="container-edit py-24 md:py-32">
        <Reveal>
          <SectionLabel index="04" tone="inverse">
            Experience
          </SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-12 border-t border-line-dark">
            {ROWS.map((r) => (
              <ExperienceRow key={r.org} r={r} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
