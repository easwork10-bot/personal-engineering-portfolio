import { KineticEdge } from "@/components/motion/KineticEdge";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/typography";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { SnabbprovPreview } from "@/components/previews/BrowserPreview";
import { AiLabMap } from "@/components/previews/AiLabMap";
import { ArchitectureFlow } from "@/components/previews/ArchitectureFlow";
import { AI_LAB, INFRA_LAB, SNABBPROV } from "@/content/portfolio";

export function SelectedWork() {
  return (
    <div id="work" className="scroll-mt-14">
      {/* Intro + 01 Snabbprov — product world */}
      <section className="relative overflow-hidden bg-surface [&>div]:relative [&>div]:z-[1]">
        <KineticEdge variant="work-left" />
        <KineticEdge variant="work-right" />
        <div className="container-edit flex flex-col justify-between gap-6 pt-20 pb-12 md:flex-row md:items-end md:pt-28">
          <div>
            <SectionLabel index="01">Selected work</SectionLabel>
            <h2 className="display-md mt-6 max-w-2xl">One product, two labs — three visual worlds.</h2>
          </div>
          <span className="label-mono text-muted-foreground">03 featured</span>
        </div>

        <div className="container-edit pb-20 md:pb-28">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="grid items-center gap-12 rounded-tl-xl rounded-br-xl bg-pale p-6 md:grid-cols-12 md:p-14"
          >
            <Reveal className="md:col-span-5">
              <ProjectHeader
                n="01"
                category={SNABBPROV.category}
                title={[SNABBPROV.name]}
                description={SNABBPROV.description}
                tags={["Next.js", "Express", "PostgreSQL", "Redis", "Docker"]}
                cta={{ to: "/work", label: "Read the build" }}
              />
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-7">
              <SnabbprovPreview />
              <p className="label-mono mt-4 text-center text-muted-foreground">Concept UI — illustrative layout</p>
            </Reveal>
          </motion.div>
        </div>
      </section>

      {/* 02 AI lab — dark technical world */}
      <section className="bg-graphite text-graphite-foreground">
        <div className="container-edit py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <ProjectHeader
                inverse
                n="02"
                category="Lab · AI Infra"
                title={["Self-Hosted", "AI Dev Lab"]}
                description={AI_LAB.description}
                tags={["Ollama", "OmniRoute", "MCP", "Tailscale"]}
                cta={{ to: "/lab", label: "Open in lab" }}
              />
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-8 md:pt-20">
              <AiLabMap />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 Infra lab — system map world */}
      <section className="border-b bg-background">
        <div className="container-edit py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <ProjectHeader
                n="03"
                category={INFRA_LAB.category}
                title={["Personal", "Infrastructure Lab"]}
                description={INFRA_LAB.description}
                tags={["Docker Compose", "Cloudflare Tunnel", "Authentik"]}
                cta={{ to: "/lab", label: "See the service map" }}
              />
            </Reveal>
            <Reveal delay={0.1} className="label-mono self-end text-muted-foreground md:col-span-4 md:col-start-9 md:text-right">
              Service map / request path
            </Reveal>
          </div>
          <Reveal delay={0.15} className="mt-14">
            <ArchitectureFlow accent="lab" nodes={INFRA_LAB.layers} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
