import { createFileRoute } from "@tanstack/react-router";
import { Experience } from "@/components/home/Experience";

const TITLE = "Experience — Coding education / Eas Alghiad";
const DESC =
  "Eas Alghiad's part-time coding teaching at Learnist, September 2022 to March 2024: programming, lesson planning and Minecraft Education Edition.";

export const Route = createFileRoute("/experience")({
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
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <main>
      <Experience standalone />
    </main>
  );
}
