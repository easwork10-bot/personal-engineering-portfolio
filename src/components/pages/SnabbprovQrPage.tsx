import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";

export function SnabbprovQrPage() {
  const t = useCopy();
  return (
    <main className="work-page flex min-h-[55vh] items-center justify-center px-6 py-20">
      <section className="max-w-md border-l-2 border-primary pl-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
          {t("Demo layer / found")}
        </p>
        <h1 className="mt-4 text-4xl font-medium">{t("You found the demo layer.")}</h1>
        <p className="mt-5 text-muted-foreground">{t("Nice try. No real BankID lives here.")}</p>
        <p className="mt-2 text-muted-foreground">{t("This portfolio flow is simulated.")}</p>
        <LocalizedLink
          className="mt-8 inline-block font-mono text-xs uppercase text-primary"
          to="/work/snabbprov/demo"
        >
          {t("← Back to Snabbprov demo")}
        </LocalizedLink>
      </section>
    </main>
  );
}
