import { WorkPage } from "@/components/pages/WorkPage";
import { languageLinks, pageHead } from "@/i18n/seo";
import { createFileRoute } from "@tanstack/react-router";
import { validateRouteLanguage } from "@/i18n/route-language";

const TITLE = "Work — Snabbprov & FlyttRadar / Eas Alghiad";
const DESC =
  "Explore Eas Alghiad’s Snabbprov driving-test availability platform and FlyttRadar housing-signal system, from concept interfaces to implementation.";

export const Route = createFileRoute("/{-$language}_/work")({
  beforeLoad: ({ params }) => validateRouteLanguage(params.language),
  head: ({ params }) => {
    if (params.language === "sv") {
      return pageHead("/work", "sv", {
        title: "Projekt — Snabbprov och FlyttRadar / Eas Alghiad",
        description:
          "Utforska Snabbprov, som bevakar körprovstider, och FlyttRadar, som analyserar flyttsignaler. Se konceptvyerna och tekniken bakom dem.",
        type: "article",
      });
    }
    return {
      links: languageLinks("/work", "en"),
      meta: [
        { title: TITLE },
        { name: "description", content: DESC },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: WorkPage,
});
