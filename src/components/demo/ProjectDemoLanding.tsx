import { useCopy } from "@/i18n/use-copy";
import "./project-demo-landing.css";

type ProjectDemoLandingProps = {
  eyebrow: string;
  title: string;
  type: string;
  description: string;
  note: string;
  actionLabel: string;
  onStart: () => void;
};

export function ProjectDemoLanding({
  eyebrow,
  title,
  type,
  description,
  note,
  actionLabel,
  onStart,
}: ProjectDemoLandingProps) {
  const t = useCopy();
  return (
    <section
      className="project-demo-landing"
      aria-label={t("{name} demo introduction", { name: title })}
    >
      <div className="project-demo-landing__identity">
        <span className="project-demo-landing__eyebrow">{t(eyebrow)}</span>
        <h1>{t(title)}</h1>
        <p className="project-demo-landing__type">{t(type)}</p>
      </div>
      <div className="project-demo-landing__action">
        <p>{t(description)}</p>
        <small>{t(note)}</small>
        <button className="project-demo-landing__cta" type="button" onClick={onStart}>
          {t(actionLabel)}
        </button>
      </div>
    </section>
  );
}
