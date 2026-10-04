import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/typography";
import { ArchitectureFlow } from "@/components/previews/ArchitectureFlow";

const STACK = ["Ubuntu", "Docker", "Reverse proxy", "Authentication", "Networking", "Self-hosted services"];

export function Lab() {
  return (
    <section id="lab" className="scroll-mt-14 bg-pale">
      <div className="container-edit py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <SectionLabel index="03" tone="lab">
              Lab
            </SectionLabel>
            <h2 className="display-md mt-6">
              Infrastructure is <br />
              <span className="text-lab">part of the work.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:col-start-8">
            <ul className="grid grid-cols-2 gap-px border bg-border">
              {STACK.map((s) => (
                <li key={s} className="label-mono bg-pale p-4">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="mt-16">
          <div className="label-mono mb-4 text-muted-foreground">Service map / Home lab</div>
          <ArchitectureFlow
            accent="lab"
            nodes={[
              { k: "Edge", v: "Public entry" },
              { k: "Proxy", v: "Routing + TLS" },
              { k: "Auth", v: "Identity layer", highlight: true },
              { k: "Apps", v: "Containerised services" },
              { k: "Data", v: "Persistent storage" },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}
