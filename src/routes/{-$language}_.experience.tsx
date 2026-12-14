import { ExperiencePage } from "@/components/pages/ExperiencePage";
import { languageLinks, pageHead } from "@/i18n/seo";
import { createFileRoute } from "@tanstack/react-router";
import { validateRouteLanguage } from "@/i18n/route-language";
import { Experience } from "@/components/home/Experience";

const TITLE = "Experience — Coding education / Eas Alghiad";
const DESC =
  "Eas Alghiad's part-time coding teaching at Learnist, September 2022 to March 2024: programming, lesson planning and Minecraft Education Edition.";

export const Route = createFileRoute("/{-$language}_/experience")({
  beforeLoad: ({ params }) => validateRouteLanguage(params.language),
  head: ({ params }) => {
    if (params.language === "sv") {
      return pageHead("/experience", "sv", {
        title: "Erfarenhet — Programmeringsundervisning / Eas Alghiad",
        description:
          "Eas Alghiads deltidsarbete som programmeringslärare på Learnist från september 2022 till mars 2024.",
        type: "website",
      });
    }
    return {
      links: languageLinks("/experience", "en"),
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
  component: ExperiencePage,
});
