import { languageLinks, pageHead } from "@/i18n/seo";
import { createFileRoute } from "@tanstack/react-router";
import { validateRouteLanguage } from "@/i18n/route-language";
import { FlyttRadarDemoPage } from "@/components/pages/FlyttRadarDemoPage";

export const Route = createFileRoute("/{-$language}_/work_/flyttradar/demo")({
  beforeLoad: ({ params }) => validateRouteLanguage(params.language),
  head: ({ params }) => {
    if (params.language === "sv") {
      return pageHead("/work/flyttradar/demo", "sv", {
        title: "FlyttRadar — Signaldemo / Eas Alghiad",
        description:
          "Följ en illustrativ observation från källpost till prioriterad flyttsignal i FlyttRadar.",
        type: "website",
      });
    }
    return {
      links: languageLinks("/work/flyttradar/demo", "en"),
      meta: [
        { title: "FlyttRadar Signal Demo — Eas Alghiad" },
        {
          name: "description",
          content:
            "Trace one illustrative FlyttRadar observation from source record to prioritised radar signal.",
        },
      ],
    };
  },
  component: FlyttRadarDemoPage,
});
