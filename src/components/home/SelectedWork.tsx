import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/typography";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { SnabbprovPreview } from "@/components/previews/BrowserPreview";
import { AiLabMap } from "@/components/previews/AiLabMap";
import { ArchitectureFlow } from "@/components/previews/ArchitectureFlow";
import { AI_LAB, INFRA_LAB, SNABBPROV, SECTIONS } from "@/content/portfolio";
import { AmbientGeometry } from "@/components/geometry/AmbientGeometry";
import { EngineeringMarginalia } from "@/components/decor/EngineeringMarginalia";

export function SelectedWork() {
  return (
    <div id="work" className="scroll-mt-14">
      {/* Intro + 01 Snabbprov — product world */}
      <section className="relative bg-surface">
        <AmbientGeometry variant="work" />
        <EngineeringMarginalia variant="snabbprov" />
        <div className="relative container-edit flex flex-col justify-between gap-6 pt-16 pb-10 md:flex-row md:items-end md:pt-24">
          <div>
            <SectionLabel index={SECTIONS.work.sectionId}>Selected work</SectionLabel>
            <h2 className="display-md mt-5 max-w-2xl">
              Products, agents & the systems behind them.
            </h2>
          </div>
          <span className="label-mono text-muted-foreground">03 featured</span>
        </div>

        <div className="relative container-edit pb-20 md:pb-28">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="grid items-center gap-12 bg-pale p-6 md:grid-cols-12 md:p-14"
          >
            <Reveal className="md:col-span-5">
              <ProjectHeader
                itemId={SNABBPROV.itemId}
                category={SNABBPROV.category}
                title={[SNABBPROV.name]}
                description={SNABBPROV.description}
                tags={["TypeScript", "Next.js", "Express", "PostgreSQL", "Redis", "Docker"]}
                cta={{ to: "/work", label: "Read the build" }}
              />
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-7">
              <SnabbprovPreview />
              <p className="label-mono mt-4 text-center text-muted-foreground">
                Snabbprov / Concept preview · not live data
              </p>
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
                itemId={AI_LAB.itemId}
                category="AI Infra"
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
      <section className="relative border-b bg-background">
        <AmbientGeometry variant="infrastructure" />
        <div className="container-edit py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <ProjectHeader
                itemId={INFRA_LAB.itemId}
                category="Infrastructure"
                title={["Personal", "Infrastructure Lab"]}
                description={INFRA_LAB.description}
                tags={["Docker Compose", "Cloudflare Tunnel", "Authentik"]}
                cta={{ to: "/lab", label: "See the service map" }}
              />
            </Reveal>
            <Reveal
              delay={0.1}
              className="label-mono self-end text-muted-foreground md:col-span-4 md:col-start-9 md:text-right"
            >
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
