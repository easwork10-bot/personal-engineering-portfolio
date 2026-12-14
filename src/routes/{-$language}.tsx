import { HomePage } from "@/components/pages/HomePage";
import { languageLinks, pageHead } from "@/i18n/seo";
import { createFileRoute } from "@tanstack/react-router";
import { validateRouteLanguage } from "@/i18n/route-language";

const TITLE = "Eas Alghiad — Software Engineer Portfolio";
const DESC =
  "Eas Alghiad: full-stack software, AI agent tooling, geospatial systems and self-hosted infrastructure. Computer Science, University of Gävle.";

export const Route = createFileRoute("/{-$language}")({
  beforeLoad: ({ params }) => validateRouteLanguage(params.language),
  head: ({ params }) => {
    if (params.language === "sv") {
      return pageHead("/", "sv", {
        title: "Eas Alghiad — Portfölj för mjukvaruutveckling",
        description:
          "Eas Alghiad. Projekt inom mjukvaruutveckling, AI-verktyg, geodata och egen drift. Datavetenskap, Högskolan i Gävle.",
        type: "website",
      });
    }
    return {
      links: languageLinks("/", "en"),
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
  component: HomePage,
});
