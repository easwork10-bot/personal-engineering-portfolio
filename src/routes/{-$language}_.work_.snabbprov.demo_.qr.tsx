import { SnabbprovQrPage } from "@/components/pages/SnabbprovQrPage";
import { languageLinks, pageHead } from "@/i18n/seo";
import { createFileRoute } from "@tanstack/react-router";
import { validateRouteLanguage } from "@/i18n/route-language";

export const Route = createFileRoute("/{-$language}_/work_/snabbprov/demo_/qr")({
  beforeLoad: ({ params }) => validateRouteLanguage(params.language),
  head: ({ params }) => {
    if (params.language === "sv") {
      return pageHead("/work/snabbprov/demo/qr", "sv", {
        title: "Snabbprov — Demolager",
        description: "QR-sidan i Snabbprovs simulerade flöde för BankID.",
        type: "website",
      });
    }
    return {
      meta: [{ title: "Snabbprov Demo Layer" }],
      links: languageLinks("/work/snabbprov/demo/qr", "en"),
    };
  },
  component: SnabbprovQrPage,
});
