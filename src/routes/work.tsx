import { AmbientGeometry } from "@/components/geometry/AmbientGeometry";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionLabel, Tag } from "@/components/typography";
import { SnabbprovPreview } from "@/components/previews/BrowserPreview";
import { SNABBPROV, SECTIONS } from "@/content/portfolio";

const TITLE = "Work — Snabbprov / Eas Alghiad";
const DESC =
  "Snabbprov: a full-stack platform monitoring Swedish driving-test appointment availability, built by Eas Alghiad.";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-background">
          <AmbientGeometry variant="work" />
          <div className="relative container-edit pt-12 pb-16 md:pt-20">
            <SectionLabel index={SECTIONS.work.sectionId}>Work / {SNABBPROV.category}</SectionLabel>
            <h1 className="display-xl mt-8">{SNABBPROV.name}</h1>
            <p className="label-mono mt-4 text-primary">
              {SNABBPROV.itemId} / {SNABBPROV.subtitle}
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {SNABBPROV.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {SNABBPROV.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-pale">
          <div className="container-edit py-16 md:py-24">
            <SnabbprovPreview />
            <p className="label-mono mt-4 text-center text-muted-foreground">
              Snabbprov / Concept preview · not live data
            </p>
          </div>
        </section>
        <section className="bg-graphite text-graphite-foreground">
          <div className="container-edit py-20 md:py-28">
            <SectionLabel index={SNABBPROV.itemId} tone="inverse">
              Implementation
            </SectionLabel>
            <ul className="mt-12 border-t border-line-dark">
              {SNABBPROV.areas.map(([k, v], i) => (
                <li key={k} className="grid gap-2 border-b border-line-dark py-6 md:grid-cols-12">
                  <span className="label-mono text-primary md:col-span-1">0{i + 1}</span>
                  <span className="font-display text-2xl tracking-tight md:col-span-4">{k}</span>
                  <span className="text-lg opacity-70 md:col-span-7">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
