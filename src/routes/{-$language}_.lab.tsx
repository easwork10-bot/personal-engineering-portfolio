import { LabPage } from "@/components/pages/LabPage";
import { languageLinks, pageHead } from "@/i18n/seo";
import { createFileRoute } from "@tanstack/react-router";
import { validateRouteLanguage } from "@/i18n/route-language";
import { AI_LAB, INFRA_LAB } from "@/content/portfolio";

const TITLE = "Lab — AI tooling & infrastructure / Eas Alghiad";
const DESC = `${AI_LAB.name} and ${INFRA_LAB.name}: agents, model routing, MCP, Docker and identity.`;

export const Route = createFileRoute("/{-$language}_/lab")({
  beforeLoad: ({ params }) => validateRouteLanguage(params.language),
  head: ({ params }) => {
    if (params.language === "sv") {
      return pageHead("/lab", "sv", {
        title: "Labb — AI-verktyg och infrastruktur / Eas Alghiad",
        description:
          "Egendrivet AI-utvecklingslabb och personligt infrastrukturlabb. Agenter, modellrouting, MCP, Docker och identitetshantering.",
        type: "website",
      });
    }
    return {
      links: languageLinks("/lab", "en"),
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
  component: LabPage,
});
