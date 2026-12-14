import { AboutPage } from "@/components/pages/AboutPage";
import { languageLinks, pageHead } from "@/i18n/seo";
import { createFileRoute } from "@tanstack/react-router";
import { validateRouteLanguage } from "@/i18n/route-language";
import { About } from "@/components/home/About";

const TITLE = "About — Software, data & infrastructure / Eas Alghiad";
const DESC =
  "Eas Alghiad, Computer Science graduate from the University of Gävle, working across full-stack software, AI tooling, GIS and Linux infrastructure.";

export const Route = createFileRoute("/{-$language}_/about")({
  beforeLoad: ({ params }) => validateRouteLanguage(params.language),
  head: ({ params }) => {
    if (params.language === "sv") {
      return pageHead("/about", "sv", {
        title: "Om mig — Mjukvara, data och infrastruktur / Eas Alghiad",
        description:
          "Eas Alghiad, utbildad i datavetenskap vid Högskolan i Gävle, med ett brett intresse för mjukvaruutveckling, data och egen drift.",
        type: "profile",
      });
    }
    return {
      links: languageLinks("/about", "en"),
      meta: [
        { title: TITLE },
        { name: "description", content: DESC },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "profile" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: AboutPage,
});
