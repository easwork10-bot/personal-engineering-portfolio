import { AmbientGeometry } from "@/components/geometry/AmbientGeometry";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/typography";
import { ABOUT_AREAS, PERSON, SECTIONS } from "@/content/portfolio";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-14 bg-pale">
      <AmbientGeometry variant="about" />
      <div className="relative container-edit grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-7">
          <SectionLabel index={SECTIONS.about.sectionId}>About</SectionLabel>
          <p className="display-md mt-6">
            {PERSON.name} — Computer Science graduate from the University of Gävle, working where{" "}
            <span className="text-primary">software, data and infrastructure</span> meet.
          </p>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Builds web products with background processing and external integrations, runs coding
            agents against self-routed models, writes GIS tooling from desktop SDKs to web maps, and
            operates a Linux lab of containerised services.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 md:pt-12">
          <div className="label-mono mb-4 text-muted-foreground">Engineering areas</div>
          <ol className="border-t border-foreground">
            {ABOUT_AREAS.map((a, i) => (
              <li key={a} className="flex items-baseline justify-between border-b py-4">
                <span className="font-display text-lg tracking-tight md:text-xl">{a}</span>
                <span className="label-mono text-primary">0{i + 1}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
