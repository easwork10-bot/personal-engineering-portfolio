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
  return (
    <section className="project-demo-landing" aria-label={`${title} demo introduction`}>
      <div className="project-demo-landing__identity">
        <span className="project-demo-landing__eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="project-demo-landing__type">{type}</p>
      </div>
      <div className="project-demo-landing__action">
        <p>{description}</p>
        <small>{note}</small>
        <button className="project-demo-landing__cta" type="button" onClick={onStart}>
          {actionLabel}
        </button>
      </div>
    </section>
  );
}
