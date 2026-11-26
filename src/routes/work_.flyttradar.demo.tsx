import { createFileRoute } from "@tanstack/react-router";
import { FlyttRadarSignalDemo } from "@/components/flyttradar/FlyttRadarSignalDemo";

export const Route = createFileRoute("/work_/flyttradar/demo")({
  head: () => ({
    meta: [
      { title: "FlyttRadar Signal Demo — Eas Alghiad" },
      {
        name: "description",
        content:
          "Trace one illustrative FlyttRadar observation from source record to prioritised radar signal.",
      },
    ],
  }),
  component: FlyttRadarDemoPage,
});

function FlyttRadarDemoPage() {
  return (
    <main className="work-page">
      <FlyttRadarSignalDemo />
    </main>
  );
}
