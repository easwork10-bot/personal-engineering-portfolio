import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { About } from "@/components/home/About";
import { SectionLabel } from "@/components/typography";
import { PERSON, SECTIONS } from "@/content/portfolio";

const TITLE = "About — Software, data & infrastructure / Eas Alghiad";
const DESC =
  "Eas Alghiad, Computer Science graduate from the University of Gävle, working across full-stack software, AI tooling, GIS and Linux infrastructure.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-pale">
          <div className="relative container-edit pt-16 pb-4 md:pt-24">
            <SectionLabel index={SECTIONS.about.sectionId}>About / Profile</SectionLabel>
            <h1 className="display-xl mt-8">
              {PERSON.name.split(" ")[0]}
              <span className="text-primary">/</span>
              <br />
              {PERSON.name.split(" ")[1]}
            </h1>
            <div className="label-mono mt-8 text-muted-foreground">
              Computer Science graduate / University of Gävle
            </div>
          </div>
        </section>
        <About />
        <section className="bg-background">
          <div className="container-edit grid gap-8 py-16 md:grid-cols-2">
            <Link to="/work" className="group border-t pt-6">
              <span className="label-mono text-primary">{SECTIONS.work.sectionId} / Work</span>
              <div className="mt-4 flex justify-between gap-4 text-2xl">
                Software & automation{" "}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
            <Link to="/academic" className="group border-t pt-6">
              <span className="label-mono text-academic">
                {SECTIONS.academic.sectionId} / Academic
              </span>
              <div className="mt-4 flex justify-between gap-4 text-2xl">
                Research & geospatial systems{" "}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
