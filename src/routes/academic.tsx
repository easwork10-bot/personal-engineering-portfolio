import { AmbientGeometry } from "@/components/geometry/AmbientGeometry";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionLabel } from "@/components/typography";
import { ThesisFrame } from "@/components/previews/ThesisFrame";
import {
  ACADEMIC_COMPACT,
  ACADEMIC_DATA,
  ACADEMIC_STANDARD,
  THESIS,
  SECTIONS,
  type AcademicProject,
} from "@/content/portfolio";

const TITLE = "Academic — Research & projects / Eas Alghiad";
const DESC =
  "Bachelor thesis with Lantmäteriet plus university projects in GIS, software, algorithms and data analysis.";

export const Route = createFileRoute("/academic")({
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
  component: AcademicPage,
});

function Rows({ items, large }: { items: AcademicProject[]; large?: boolean }) {
  return (
    <ul className="mt-8 border-t">
      {items.map((p) => (
        <li key={p.name} className="grid gap-3 border-b py-6 md:grid-cols-12">
          <span className="label-mono text-academic md:col-span-3">
            {p.itemId} / {p.group}
          </span>
          <div className="md:col-span-5">
            <div
              className={
                large
                  ? "font-display text-3xl tracking-tight"
                  : "font-display text-xl tracking-tight"
              }
            >
              {p.name}
            </div>
            {(p.purpose || p.points.length > 0) && (
              <p className="mt-2 text-muted-foreground">{p.purpose ?? p.points.join(" · ")}</p>
            )}
          </div>
          <span className="label-mono text-muted-foreground md:col-span-4 md:text-right">
            {p.stack.join(" / ")}
          </span>
        </li>
      ))}
    </ul>
  );
}

function AcademicPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-surface">
          <AmbientGeometry variant="academic" />
          <div className="relative container-edit grid gap-12 py-16 md:grid-cols-12 md:py-24">
            <div className="md:col-span-6">
              <SectionLabel index={SECTIONS.academic.sectionId} tone="academic">
                Academic / {THESIS.itemId} / Featured research
              </SectionLabel>
              <h1 className="display-lg mt-8">{THESIS.title}</h1>
              <p className="mt-6 text-lg text-muted-foreground">{THESIS.summary}</p>
              <ol className="mt-10 border-t">
                {THESIS.method.map(([k, v]) => (
                  <li key={k} className="grid grid-cols-[110px_1fr] border-b py-4">
                    <span className="label-mono text-academic">{k}</span>
                    <span>{v}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <ThesisFrame />
            </div>
          </div>
        </section>
        <section className="bg-background">
          <div className="container-edit py-16 md:py-24">
            <SectionLabel index="ACADEMIC.SOFTWARE" tone="academic">
              Software & geospatial
            </SectionLabel>
            <Rows items={ACADEMIC_STANDARD} large />
            <div className="mt-16">
              <SectionLabel index="ACADEMIC.APPLICATIONS" tone="academic">
                Applications & algorithms
              </SectionLabel>
            </div>
            <Rows items={ACADEMIC_COMPACT} />
            <div className="mt-16">
              <SectionLabel index="ACADEMIC.DATA" tone="academic">
                Data & analysis
              </SectionLabel>
            </div>
            <Rows items={ACADEMIC_DATA} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
