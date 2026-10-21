import { FlyttRadarMural } from "@/components/geometry/FlyttRadarMural";
import { AmbientGeometry } from "@/components/geometry/AmbientGeometry";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionLabel, Tag } from "@/components/typography";
import { SnabbprovPreview } from "@/components/previews/BrowserPreview";
import { FlyttRadarPreview } from "@/components/previews/FlyttRadarPreview";
import { FLYTTRADAR, SECTIONS, SNABBPROV } from "@/content/portfolio";
import { SnabbprovTechnicalMural } from "@/components/geometry/SnabbprovTechnicalMural";

const TITLE = "Work — Snabbprov & FlyttRadar / Eas Alghiad";
const DESC =
  "Explore Eas Alghiad’s Snabbprov driving-test availability platform and FlyttRadar housing-signal system, from concept interfaces to implementation.";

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
    <div className="work-page">
      <Header />
      <main>
        <section className="relative bg-background">
          <AmbientGeometry variant="work" />
          <div className="relative container-edit py-10 md:pt-14 md:pb-12">
            <SectionLabel index={SECTIONS.work.sectionId}>Work / {SNABBPROV.category}</SectionLabel>
            <h1 className="work-title mt-6">{SNABBPROV.name}</h1>
            <p className="label-mono mt-3 text-primary">
              {SNABBPROV.itemId} / {SNABBPROV.subtitle}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-[17px]">
              {SNABBPROV.description}
            </p>
            <Link
              to="/work/snabbprov/demo"
              className="label-mono mt-6 inline-block border-b border-primary pb-1 text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Open system demo →
            </Link>
            <div className="mt-5 flex flex-wrap gap-1.5 [&>span]:text-[10px]">
              {SNABBPROV.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
        </section>
        <section className="relative bg-pale">
          <SnabbprovTechnicalMural />
          <div className="relative z-[1] container-edit py-10 md:py-12">
            <div className="work-preview">
              <SnabbprovPreview />
              <p className="label-mono mt-4 text-center text-muted-foreground">
                Snabbprov / Concept preview · not live data
              </p>
            </div>
          </div>
        </section>
        <section className="bg-graphite text-graphite-foreground">
          <div className="container-edit py-12 md:py-16">
            <SectionLabel index={SNABBPROV.itemId} tone="inverse">
              Implementation
            </SectionLabel>
            <TechnicalRows areas={SNABBPROV.areas} />
          </div>
        </section>
        <section className="bg-background">
          <div className="container-edit py-10 md:py-14">
            <SectionLabel index={FLYTTRADAR.itemId}>{FLYTTRADAR.category}</SectionLabel>
            <h2 className="work-title mt-6">{FLYTTRADAR.name}</h2>
            <div className="flyttradar-identity" aria-label="FlyttSignal backend and data engine">
              <span className="flyttradar-identity-primary">{FLYTTRADAR.engine}</span>
              <span className="flyttradar-identity-secondary">Backend / Data Engine</span>
            </div>
            <div className="flyttradar-hero-copy mt-5">
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-[17px]">
                {FLYTTRADAR.description} {FLYTTRADAR.detail}
              </p>
              <p className="flyttradar-relationship mt-4">{FLYTTRADAR.relationship}</p>
            </div>
            <div className="mt-5 flex max-w-xl flex-wrap gap-1.5 [&>span]:text-[10px]">
              {FLYTTRADAR.stack.map((technology) => (
                <Tag key={technology}>{technology}</Tag>
              ))}
            </div>
            <Link className="label-mono mt-6 inline-block text-primary" to="/work/flyttradar/demo">
              Explore signal demo →
            </Link>
          </div>
        </section>
        <section className="bg-surface fr-exhibit-section">
          <FlyttRadarMural />
          <div className="relative z-[1] container-edit py-10 md:py-12">
            <div className="work-preview">
              <FlyttRadarPreview />
              <p className="label-mono mt-4 text-center text-muted-foreground">
                FlyttRadar / Concept preview · illustrative data
              </p>
            </div>
          </div>
        </section>
        <section className="bg-graphite text-graphite-foreground">
          <div className="container-edit py-12 md:py-16">
            <SectionLabel index={FLYTTRADAR.itemId} tone="inverse">
              System
            </SectionLabel>
            <ol
              aria-label="FlyttSignal system flow"
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3"
            >
              {FLYTTRADAR.pipeline.map((stage, i) => (
                <li key={stage} className="flex items-center gap-3 text-sm md:text-base">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-primary">
                      →
                    </span>
                  )}
                  <span>{stage}</span>
                </li>
              ))}
            </ol>
            <TechnicalRows areas={FLYTTRADAR.areas} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function TechnicalRows({ areas }: { areas: [string, string][] }) {
  return (
    <ul className="mt-8 border-t border-line-dark">
      {areas.map(([title, description], i) => (
        <li
          key={title}
          className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 gap-y-2 border-b border-line-dark py-[22px] md:grid-cols-12 md:gap-4"
        >
          <span className="label-mono shrink-0 text-primary md:col-span-1">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 font-display text-lg md:col-span-4 md:text-xl">{title}</span>
          <span className="col-start-2 min-w-0 text-[15px] leading-relaxed text-graphite-foreground/70 md:col-span-7 md:col-start-auto md:text-base">
            {description}
          </span>
        </li>
      ))}
    </ul>
  );
}
