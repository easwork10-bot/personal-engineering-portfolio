import { useCopy } from "@/i18n/use-copy";
import { useState } from "react";
import { SectionLabel } from "@/components/typography";
import { EXPERIENCE, LEARNIST, SECTIONS } from "@/content/portfolio";
import { LearnistIllustration } from "./LearnistIllustration";
import "./experience-feature.css";

function ExperienceTopics({ label, topics }: { label: string; topics: readonly string[] }) {
  const t = useCopy();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <ol className="experience-feature__topics" role="list" aria-label={t(label)}>
      {topics.map((topic, index) => (
        <li key={topic}>
          <button
            type="button"
            aria-pressed={selected === topic}
            onClick={() => setSelected(topic)}
          >
            <span className="experience-feature__topic-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{t(topic)}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

export function Experience({ standalone = false }: { standalone?: boolean }) {
  const t = useCopy();
  return (
    <section
      id="experience"
      className={
        standalone ? "experience-feature experience-feature--standalone" : "experience-feature"
      }
      aria-label={t("Experience")}
    >
      <div className="experience-feature__inner">
        <header className="experience-feature__header">
          <SectionLabel
            index={SECTIONS.experience.sectionId}
            tone="inverse"
            className="experience-feature__label"
          >
            {t("Experience")}
          </SectionLabel>
        </header>
        {EXPERIENCE.map((entry, index) => {
          const Title = standalone && index === 0 ? "h1" : "h2";

          return (
            <article
              key={entry.itemId}
              className="experience-feature__entry"
              aria-labelledby={`${entry.itemId}-title`}
            >
              <div className="experience-feature__story">
                <p className="label-mono experience-feature__meta">
                  {entry.itemId} <span>/</span> {t(entry.when)}
                </p>
                <Title id={`${entry.itemId}-title`} className="experience-feature__title">
                  {t(entry.org)}
                </Title>
                <p className="label-mono experience-feature__role">
                  {t(t(entry.role).replace(" · ", " • "))}
                </p>
                <p className="experience-feature__description">{t(entry.description)}</p>
              </div>
              {entry.itemId === LEARNIST.itemId && (
                <div className="experience-feature__art">
                  <LearnistIllustration />
                </div>
              )}
              <ExperienceTopics
                label={t("{org} topics", { org: entry.org })}
                topics={entry.points}
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}
