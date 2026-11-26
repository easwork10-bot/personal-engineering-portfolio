import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/work_/snabbprov/demo_/qr")({
  head: () => ({ meta: [{ title: "Snabbprov Demo Layer" }] }),
  component: SnabbprovQrPage,
});

function SnabbprovQrPage() {
  return (
    <main className="work-page flex min-h-[55vh] items-center justify-center px-6 py-20">
      <section className="max-w-md border-l-2 border-primary pl-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
          Demo layer / found
        </p>
        <h1 className="mt-4 text-4xl font-medium">You found the demo layer.</h1>
        <p className="mt-5 text-muted-foreground">Nice try. No real BankID lives here.</p>
        <p className="mt-2 text-muted-foreground">This portfolio flow is simulated.</p>
        <Link
          className="mt-8 inline-block font-mono text-xs uppercase text-primary"
          to="/work/snabbprov/demo"
        >
          ← Back to Snabbprov demo
        </Link>
      </section>
    </main>
  );
}
