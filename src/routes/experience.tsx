import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { Experience } from "@/components/home/Experience";
import { SectionLabel } from "@/components/typography";

import { SECTIONS } from "@/content/portfolio";

const TITLE = "Experience — Coding education / Eas Alghiad";
const DESC =
  "Eas Alghiad's part-time coding teaching at Learnist, September 2022 to March 2024: programming, lesson planning and Minecraft Education Edition.";

export const Route = createFileRoute("/experience")({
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
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-graphite text-graphite-foreground">
          <div className="container-edit pt-16 pb-6 md:pt-24">
            <SectionLabel index={SECTIONS.experience.sectionId} tone="inverse">
              Experience / Education
            </SectionLabel>
            <h1 className="display-xl mt-8">
              Teaching
              <br />
              <span className="text-primary">through code.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-graphite-foreground/70">
              Introductory programming education, structured exercises and practical problem-solving
              — adapted to different learning levels.
            </p>
          </div>
        </section>
        <Experience />
      </main>
      <Footer />
    </>
  );
}
