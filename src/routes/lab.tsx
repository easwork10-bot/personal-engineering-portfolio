import { createFileRoute } from "@tanstack/react-router";
import { InfrastructureLabShowcase } from "@/components/lab/InfrastructureLabShowcase";
import { LabShowcase } from "@/components/lab/LabShowcase";
import { AI_LAB, INFRA_LAB } from "@/content/portfolio";

const TITLE = "Lab — AI tooling & infrastructure / Eas Alghiad";
const DESC = `${AI_LAB.name} and ${INFRA_LAB.name}: agents, model routing, MCP, Docker and identity.`;

export const Route = createFileRoute("/lab")({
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
  component: LabPage,
});

function LabPage() {
  return (
    <main className="lab-page">
      <LabShowcase />
      <InfrastructureLabShowcase />
    </main>
  );
}
