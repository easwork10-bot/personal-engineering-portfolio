import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { AcademicHighlight } from "@/components/home/AcademicHighlight";
import { Experience } from "@/components/home/Experience";
import { About } from "@/components/home/About";

const TITLE = "Eas Alghiad — Software Engineer Portfolio";
const DESC =
  "Eas Alghiad: full-stack software, AI agent tooling, geospatial systems and self-hosted infrastructure. Computer Science, University of Gävle.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <AcademicHighlight />
        <Experience />
        <About />
      </main>
      <Footer />
    </>
  );
}
