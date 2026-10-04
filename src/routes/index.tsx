import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Academic } from "@/components/home/Academic";
import { Lab } from "@/components/home/Lab";
import { Experience } from "@/components/home/Experience";

const TITLE = "BM/ — Software Engineer & Computer Science Portfolio";
const DESC = "Engineering portfolio: software products, AI learning systems and technical infrastructure. Based in Sweden.";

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
        <Academic />
        <Lab />
        <Experience />
      </main>
      <Footer />
    </>
  );
}
