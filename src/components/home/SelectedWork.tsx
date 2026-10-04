import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/typography";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { MobilePreview } from "@/components/previews/MobilePreview";
import { FlyttRadarPreview } from "@/components/previews/BrowserPreview";
import { NotebookPreview } from "@/components/previews/NotebookPreview";

export function SelectedWork() {
  return (
    <div id="work" className="scroll-mt-14">
      {/* Intro chapter — white */}
      <section className="bg-surface">
        <div className="container-edit flex flex-col justify-between gap-6 pt-20 pb-12 md:flex-row md:items-end md:pt-28">
          <div>
            <SectionLabel index="01">Selected work</SectionLabel>
            <h2 className="display-md mt-6 max-w-2xl">Three products, three visual worlds.</h2>
          </div>
          <span className="label-mono text-muted-foreground">03 projects / 2024—26</span>
        </div>

        {/* 01 Taxi Theory — pale red feature area */}
        <div className="container-edit pb-20 md:pb-28">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="grid items-center gap-12 rounded-tl-xl rounded-br-xl bg-pale p-6 md:grid-cols-2 md:p-16"
          >
            <Reveal>
              <ProjectHeader
                n="01"
                category="Product · Mobile"
                title={["Taxi Theory", "Platform"]}
                description="A structured mobile learning system for Swedish taxi theory, designed around curriculum traceability and progressive assessment."
                tags={["React Native", "Expo", "TypeScript"]}
                cta={{ to: "/work/taxi-theory", label: "Read case study" }}
              />
            </Reveal>
            <Reveal delay={0.1} className="py-4">
              <MobilePreview />
              <p className="label-mono mt-5 text-center text-muted-foreground">Concept UI — illustrative values</p>
            </Reveal>
          </motion.div>
        </div>
      </section>

      {/* 02 FlyttRadar — off-white, browser-led */}
      <section className="border-y bg-background">
        <div className="container-edit grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <Reveal className="md:col-span-4">
            <ProjectHeader
              n="02"
              category="Full-stack · Data"
              title={["FlyttRadar"]}
              description="A browser-based data product surfacing area signals for relocation decisions. Detailed write-up in progress."
              tags={["Full-stack", "Data", "Web"]}
              cta={{ label: "Case study — in progress" }}
            />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-8">
            <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.3 }}>
              <FlyttRadarPreview />
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* 03 AI Math Tutor — graphite */}
      <section className="bg-graphite text-graphite-foreground">
        <div className="container-edit py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <ProjectHeader
                inverse
                n="03"
                category="AI · Education"
                title={["Agentic AI", "Math Tutor"]}
                description="A mathematics learning system built around structured hints, error analysis and handwritten problem-solving workflows."
                tags={["AI", "Education", "Handwriting"]}
                cta={{ label: "Case study — in progress" }}
              />
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-7 md:pt-16">
              <NotebookPreview />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
