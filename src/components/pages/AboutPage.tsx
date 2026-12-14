import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { About } from "@/components/home/About";
import { SectionLabel } from "@/components/typography";
import { PERSON, SECTIONS } from "@/content/portfolio";

export function AboutPage() {
  const t = useCopy();
  return (
    <main>
      <section className="relative bg-pale">
        <div className="relative container-edit pt-16 pb-4 md:pt-24">
          <SectionLabel index={SECTIONS.about.sectionId}>{t("About / Profile")}</SectionLabel>
          <h1 className="display-xl mt-8">
            {t(PERSON.name.split(" ")[0])}
            <span className="text-primary">/</span>
            <br />
            {t(PERSON.name.split(" ")[1])}
          </h1>
          <div className="label-mono mt-8 text-muted-foreground">
            {t("Computer Science graduate / University of Gävle")}
          </div>
        </div>
      </section>
      <About />
      <section className="bg-background">
        <div className="container-edit grid gap-8 py-16 md:grid-cols-2">
          <LocalizedLink to="/work" className="group border-t pt-6">
            <span className="label-mono text-primary">
              {SECTIONS.work.sectionId} {t("/ Work")}
            </span>
            <div className="mt-4 flex justify-between gap-4 text-2xl">
              {t("Software & automation")}{" "}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </div>
          </LocalizedLink>
          <LocalizedLink to="/academic" className="group border-t pt-6">
            <span className="label-mono text-academic">
              {SECTIONS.academic.sectionId} {t("/ Academic")}
            </span>
            <div className="mt-4 flex justify-between gap-4 text-2xl">
              {t("Research & geospatial systems")}{" "}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </div>
          </LocalizedLink>
        </div>
      </section>
    </main>
  );
}
