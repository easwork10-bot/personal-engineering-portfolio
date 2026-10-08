import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionLabel, Tag } from "@/components/typography";
import { AiLabMap } from "@/components/previews/AiLabMap";
import { ArchitectureFlow } from "@/components/previews/ArchitectureFlow";
import { AI_LAB, INFRA_LAB, SECTIONS } from "@/content/portfolio";

const TITLE = "Lab — AI tooling & infrastructure / Eas Alghiad";
const DESC =
  "Self-hosted AI development lab and personal infrastructure lab: agents, model routing, MCP, Docker and identity.";

export const Route = createFileRoute("/lab")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LabPage,
});

function LabPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-graphite text-graphite-foreground">
          <div className="relative container-edit py-16 md:py-24">
            <SectionLabel index={SECTIONS.lab.sectionId} tone="inverse">
              Lab / {AI_LAB.itemId} / AI Infrastructure · Developer Tooling
            </SectionLabel>
            <h1 className="display-lg mt-8">{AI_LAB.name}</h1>
            <p className="mt-6 max-w-xl text-lg opacity-70">{AI_LAB.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {AI_LAB.stack.map((s) => (
                <Tag key={s} inverse>
                  {s}
                </Tag>
              ))}
            </div>
            <div className="mt-14">
              <AiLabMap />
            </div>
            <ul className="label-mono mt-12 grid grid-cols-2 gap-px bg-line-dark md:grid-cols-3">
              {AI_LAB.areas.map((a) => (
                <li key={a} className="bg-graphite p-4">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="bg-pale">
          <div className="container-edit py-16 md:py-24">
            <SectionLabel index={INFRA_LAB.itemId} tone="lab">
              Infrastructure
            </SectionLabel>
            <h2 className="display-lg mt-8">{INFRA_LAB.name}</h2>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{INFRA_LAB.description}</p>
            <div className="mt-14">
              <ArchitectureFlow accent="lab" nodes={INFRA_LAB.layers} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
