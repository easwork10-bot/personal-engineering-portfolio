import { SnabbprovDemoPage } from "@/components/pages/SnabbprovDemoPage";
import { languageLinks, pageHead } from "@/i18n/seo";
import { createFileRoute } from "@tanstack/react-router";
import { validateRouteLanguage } from "@/i18n/route-language";
export const Route = createFileRoute("/{-$language}_/work_/snabbprov/demo")({
  beforeLoad: ({ params }) => validateRouteLanguage(params.language),
  head: ({ params }) => {
    if (params.language === "sv") {
      return pageHead("/work/snabbprov/demo", "sv", {
        title: "Snabbprov — Interaktiv produkt- och systemdemo",
        description:
          "Prova en simulerad version av Snabbprov och följ vad som sker i systemet för varje åtgärd. Inga riktiga BankID- eller leverantörsanrop.",
        type: "website",
      });
    }
    return {
      links: languageLinks("/work/snabbprov/demo", "en"),
      meta: [
        { title: "Snabbprov / Interactive Product + System Demo" },
        {
          name: "description",
          content:
            "Use a simulated Snabbprov product and explore the system behind each action. No live BankID or provider requests.",
        },
      ],
    };
  },
  component: SnabbprovDemoPage,
});
