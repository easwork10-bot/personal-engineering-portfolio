import { createFileRoute } from "@tanstack/react-router";
import { FlyttRadarWorkShowcase } from "@/components/work/FlyttRadarWorkShowcase";
import { SnabbprovFlyttRadarTransition } from "@/components/work/SnabbprovFlyttRadarTransition";
import { SnabbprovWorkShowcase } from "@/components/work/SnabbprovWorkShowcase";
import { WorkEndingTransition } from "@/components/work/WorkEndingTransition";

const TITLE = "Work — Snabbprov & FlyttRadar / Eas Alghiad";
const DESC =
  "Explore Eas Alghiad’s Snabbprov driving-test availability platform and FlyttRadar housing-signal system, from concept interfaces to implementation.";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <main className="work-page">
      <SnabbprovWorkShowcase />
      <SnabbprovFlyttRadarTransition />
      <FlyttRadarWorkShowcase />
      <WorkEndingTransition />
    </main>
  );
}
