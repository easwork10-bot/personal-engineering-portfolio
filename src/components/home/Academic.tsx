import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/typography";

const ITEMS = [
  { k: "Thesis", v: "Bachelor thesis" },
  { k: "Course", v: "Distributed systems" },
  { k: "Course", v: "Algorithms and data structures" },
  { k: "Course", v: "Artificial intelligence coursework" },
];

export function Academic() {
  return (
    <section id="academic" className="scroll-mt-14 bg-surface">
      <div className="container-edit grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-5">
          <SectionLabel index="02" tone="academic">
            Academic
          </SectionLabel>
          <h2 className="display-md mt-6">
            Research, systems and <span className="text-academic">computer science.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
          <ul className="border-t">
            {ITEMS.map((it, i) => (
              <li key={it.v} className="group grid grid-cols-[48px_1fr_auto] items-baseline border-b py-6">
                <span className="label-mono text-academic">0{i + 1}</span>
                <span className="font-display text-xl tracking-tight md:text-2xl">{it.v}</span>
                <span className="label-mono text-muted-foreground">{it.k}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
