import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { Meta, SectionLabel } from "@/components/typography";
import { MobilePreview } from "@/components/previews/MobilePreview";
import { ArchitectureFlow } from "@/components/previews/ArchitectureFlow";
import { ScreenshotGallery, VideoPlaceholder, LiveDemoPlaceholder } from "@/components/previews/MediaPlaceholders";

const TITLE = "Taxi Theory Platform — Case Study / BM/";
const DESC = "Case study: a mobile learning system for Swedish taxi theory built on curriculum traceability and progressive assessment.";

export const Route = createFileRoute("/work/taxi-theory")({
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
  component: TaxiTheory,
});

const STATS = [
  ["2", "Major exam areas"],
  ["32+", "Reviewed lessons"],
  ["300+", "Question items"],
  ["50", "Full mock items"],
];

const DECISIONS = [
  ["Content model", "Separate curriculum entities from UI so lessons and assessments remain maintainable."],
  ["Mobile first", "React Native / Expo for a focused mobile product and fast iteration."],
  ["Traceability", "Keep source relationships explicit instead of burying facts inside question text."],
  ["Progressive testing", "Topic checkpoints, subject checkpoints and full mocks share the same assessment foundation."],
];

function TaxiTheory() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-background">
          <div className="container-edit pt-12 pb-16 md:pt-20">
            <Link to="/" hash="work" className="label-mono text-muted-foreground hover:text-foreground">
              ← Selected work
            </Link>
            <div className="label-mono mt-12 text-primary">Project 01 / Mobile learning</div>
            <h1 className="display-xl mt-6">
              Taxi Theory
              <br />
              Platform
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A structured mobile learning system for Swedish taxi theory, designed around curriculum traceability and progressive assessment.
            </p>
            <div className="mt-14 grid grid-cols-2 gap-6 border-t pt-6 md:grid-cols-4">
              <Meta k="Role" v="Product + engineering" />
              <Meta k="Stack" v="React Native / Expo" />
              <Meta k="Data" v="Supabase / Postgres" />
              <Meta k="Status" v="Active" />
            </div>
          </div>
        </section>

        {/* Overview + problem */}
        <section className="bg-pale">
          <div className="container-edit grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
            <Reveal>
              <SectionLabel index="00">Product overview</SectionLabel>
              <p className="display-md mt-6">One focused app for preparing the Swedish taxi theory exam.</p>
              <div className="mt-12">
                <SectionLabel index="01">The problem</SectionLabel>
                <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                  Exam preparation material is often disconnected from its sources. Questions drift from the regulation they test, and learners can’t see what they actually know.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <MobilePreview />
            </Reveal>
          </div>
        </section>

        {/* System design */}
        <section className="bg-graphite text-graphite-foreground">
          <div className="container-edit py-20 md:py-28">
            <SectionLabel index="02" tone="inverse">System design</SectionLabel>
            <h2 className="display-md mt-6">
              Content → Learning → <span className="text-primary">Assessment</span>
            </h2>
            <div className="mt-14">
              <ArchitectureFlow
                inverse
                nodes={[
                  { k: "Source", v: "Official regulation" },
                  { k: "Fact", v: "Verified knowledge" },
                  { k: "Lesson", v: "Structured teaching", highlight: true },
                  { k: "Question", v: "Versioned item" },
                  { k: "Assessment", v: "Checkpoint / mock" },
                ]}
              />
            </div>
            <div className="mt-14 grid gap-4 border-t border-line-dark pt-8 md:grid-cols-12">
              <span className="label-mono text-primary md:col-span-3">Why this matters</span>
              <p className="text-xl leading-snug md:col-span-7">
                A question can be traced back through lesson and verified fact to the curriculum requirement and source.
              </p>
            </div>
          </div>
        </section>

        {/* Product structure */}
        <section className="bg-surface">
          <div className="container-edit py-20 md:py-28">
            <SectionLabel index="03">Product structure</SectionLabel>
            <div className="mt-12 grid grid-cols-2 border-t md:grid-cols-4">
              {STATS.map(([n, l], i) => (
                <div key={l} className={`border-b py-8 md:border-b-0 ${i % 2 ? "pl-6" : ""} md:pl-6 md:first:pl-0 ${i > 0 ? "md:border-l" : ""} ${i % 2 ? "border-l" : ""}`}>
                  <div className="font-display text-5xl font-medium tracking-tight md:text-7xl">{n}</div>
                  <div className="label-mono mt-3 text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
            <p className="label-mono mt-6 text-muted-foreground">
              * Placeholder figures until final project audit — not verified production statistics.
            </p>
          </div>
        </section>

        {/* Technical decisions */}
        <section className="bg-background">
          <div className="container-edit py-20 md:py-28">
            <SectionLabel index="04">Technical decisions</SectionLabel>
            <div className="mt-12 grid gap-px border bg-border md:grid-cols-2">
              {DECISIONS.map(([k, v], i) => (
                <div key={k} className="bg-background p-6 md:p-10">
                  <div className="label-mono flex justify-between">
                    <span>{k}</span>
                    <span className="text-primary">0{i + 1}</span>
                  </div>
                  <p className="mt-8 max-w-md text-lg leading-snug">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Media */}
        <section className="bg-surface">
          <div className="container-edit grid gap-8 py-20 md:grid-cols-2 md:py-28">
            <div>
              <SectionLabel index="05">Media</SectionLabel>
              <div className="mt-8"><ScreenshotGallery /></div>
            </div>
            <div className="flex flex-col gap-6 md:pt-14">
              <VideoPlaceholder />
              <LiveDemoPlaceholder />
            </div>
          </div>
        </section>

        {/* Next */}
        <Link to="/" hash="work" className="group block bg-graphite text-graphite-foreground">
          <div className="container-edit flex items-end justify-between py-16 md:py-24">
            <div>
              <div className="label-mono opacity-60">Next project / 02</div>
              <div className="display-lg mt-4">FlyttRadar</div>
            </div>
            <span className="display-md text-primary transition-transform group-hover:translate-x-2">→</span>
          </div>
        </Link>
      </main>
      <Footer />
    </>
  );
}
