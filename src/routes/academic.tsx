import { createFileRoute } from "@tanstack/react-router";
import { AcademicArchive } from "@/components/academic/AcademicArchive";
import { AcademicHero } from "@/components/academic/AcademicHero";
import { AcademicStudyDetails } from "@/components/academic/AcademicStudyDetails";
import { THESIS } from "@/content/portfolio";

const TITLE = "Academic — Research & projects / Eas Alghiad";
const DESC = `${THESIS.title} plus university projects in GIS, software, algorithms and data analysis.`;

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

function AcademicPage() {
  return (
    <main>
      <div className="academic-thesis">
        <AcademicHero />
        <AcademicStudyDetails />
      </div>
      <AcademicArchive />
    </main>
  );
}
