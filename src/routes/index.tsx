import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { HeroToWorkTransition } from "@/components/home/HeroToWorkTransition";
import { SelectedWork } from "@/components/home/SelectedWork";
import { AcademicSignalTransition } from "@/components/home/AcademicSignalTransition";
import { AcademicToExperienceTransition } from "@/components/home/AcademicToExperienceTransition";
import { ExperienceToAboutTransition } from "@/components/home/ExperienceToAboutTransition";

const TITLE = "Eas Alghiad — Software Engineer Portfolio";
const DESC =
  "Eas Alghiad: full-stack software, AI agent tooling, geospatial systems and self-hosted infrastructure. Computer Science, University of Gävle.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <HeroToWorkTransition />
      <SelectedWork />
      <AcademicSignalTransition />
      <AcademicToExperienceTransition />
      <ExperienceToAboutTransition />
    </main>
  );
}
