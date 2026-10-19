import { createFileRoute } from "@tanstack/react-router";
import { SnabbprovDemoShell } from "@/components/demo/SnabbprovDemoShell";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
export const Route = createFileRoute("/work_/snabbprov/demo")({
  head: () => ({
    meta: [
      { title: "Snabbprov / Interactive Product + System Demo" },
      {
        name: "description",
        content:
          "Use a simulated Snabbprov product and explore the system behind each action. No live BankID or provider requests.",
      },
    ],
  }),
  component: SnabbprovDemoPage,
});

function SnabbprovDemoPage() {
  return (
    <div className="snabbprov-demo-page bg-background">
      <Header />
      <SnabbprovDemoShell />
      <Footer />
    </div>
  );
}
