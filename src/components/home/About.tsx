import { useCopy } from "@/i18n/use-copy";
import { AmbientGeometry } from "@/components/geometry/AmbientGeometry";
import { Reveal } from "@/components/motion/Reveal";
import { ABOUT_AREAS, PERSON } from "@/content/portfolio";

export function About() {
  const t = useCopy();
  return (
    <section id="about" className="relative bg-pale">
      <AmbientGeometry variant="about" />
      <div className="relative container-edit grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-7">
          <p className="display-md mt-6">
            {t(PERSON.about.opening)}{" "}
            <span className="text-primary">{t(PERSON.about.curiosity)}</span>
          </p>
          <div className="mt-8 max-w-lg space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>{t(PERSON.about.exploration)}</p>
            <p>{t(PERSON.about.approach)}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 md:pt-12">
          <div className="label-mono mb-4 text-muted-foreground">{t("Engineering areas")}</div>
          <ol className="border-t border-foreground">
            {ABOUT_AREAS.map((a, i) => (
              <li key={a} className="flex items-baseline justify-between border-b py-4">
                <span className="font-display text-lg tracking-tight md:text-xl">{t(a)}</span>
                <span className="label-mono text-primary">0{i + 1}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
