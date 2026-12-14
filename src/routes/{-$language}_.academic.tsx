import { AcademicPage } from "@/components/pages/AcademicPage";
import { languageLinks, pageHead } from "@/i18n/seo";
import { createFileRoute } from "@tanstack/react-router";
import { validateRouteLanguage } from "@/i18n/route-language";
import { THESIS } from "@/content/portfolio";

const TITLE = "Academic — Research & projects / Eas Alghiad";
const DESC = `${THESIS.title} plus university projects in GIS, software, algorithms and data analysis.`;

export const Route = createFileRoute("/{-$language}_/academic")({
  beforeLoad: ({ params }) => validateRouteLanguage(params.language),
  head: ({ params }) => {
    if (params.language === "sv") {
      return pageHead("/academic", "sv", {
        title: "Akademiskt — Forskning och projekt / Eas Alghiad",
        description:
          "Examensarbete med Lantmäteriet och högskoleprojekt inom GIS, mjukvaruutveckling, algoritmer och dataanalys.",
        type: "website",
      });
    }
    return {
      links: languageLinks("/academic", "en"),
      meta: [
        { title: TITLE },
        { name: "description", content: DESC },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: AcademicPage,
});
