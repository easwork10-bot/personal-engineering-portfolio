import { useCopy } from "@/i18n/use-copy";
import { ACADEMIC_ARCHIVE } from "@/content/portfolio";
import { AcademicArchiveIllustration } from "./AcademicArchiveIllustration";
import { AcademicArchiveTerrain } from "./AcademicArchiveTerrain";
import "./academic-archive.css";

const projectCount = ACADEMIC_ARCHIVE.reduce((count, { projects }) => count + projects.length, 0);

export function AcademicArchive() {
  const t = useCopy();
  return (
    <section id="academic-archive" className="academic-archive" aria-labelledby="archive-title">
      <AcademicArchiveTerrain />
      <svg
        className="academic-archive__closing-contours"
        viewBox="0 0 650 145"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M18 145 96 125 178 98 254 123 336 94 432 128 508 105Q553 96 569 74L608 31Q621 18 650 12V145Z"
          fill="#f8424e"
          fillOpacity=".05"
          stroke="#ea4954"
        />
        <path
          d="M148 145 244 130 331 105 410 122 453 126 535 108Q570 96 590 72L626 42 650 33V145Z"
          fill="#f8424e"
          fillOpacity=".13"
          stroke="#e94d58"
          strokeOpacity=".62"
        />
        <path
          d="M274 145 397 130 483 134 544 131Q584 119 606 94L628 82 650 76V145Z"
          fill="#ed2332"
          fillOpacity=".3"
          stroke="#e1273a"
        />
        <path
          d="M450 145 554 142Q584 135 612 116L650 103V145Z"
          fill="#be0e24"
          fillOpacity=".76"
          stroke="#bb1022"
        />
      </svg>
      <div className="academic-archive__inner">
        <header className="academic-archive__intro">
          <div>
            <h2 id="archive-title" className="academic-archive__title">
              {t("Academic Archive")}
              <span>.</span>
            </h2>
            <p className="academic-archive__lede">
              {t(
                "Coursework, research, and academic software projects across software engineering, geospatial systems, and data analysis.",
              )}
            </p>
          </div>
          <p className="academic-archive__designation">
            {t("University projects & academic software")}
          </p>
        </header>

        {ACADEMIC_ARCHIVE.map(({ category, title, description, projects }, index) => (
          <section
            className="academic-archive__band"
            key={category}
            aria-labelledby={`archive-${category}`}
          >
            {index > 0 && (
              <svg
                className="academic-archive__band-break"
                viewBox="0 0 72 58"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M0 58 46 12Q56 0 71 0H72" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <div className="academic-archive__category">
              <span className="academic-archive__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 id={`archive-${category}`}>
                <span>{t("Academic.")}</span> {t(title)}
              </h3>
              <p>{t(description)}</p>
            </div>
            <div className="academic-archive__artwork" aria-hidden="true">
              <AcademicArchiveIllustration category={category} />
            </div>
            <ul className="academic-archive__projects" role="list">
              {projects.map((project) => (
                <li className="academic-archive__project" key={project.itemId}>
                  <span className="academic-archive__id">{project.itemId}</span>
                  <div className="academic-archive__project-copy">
                    <h4>{t(project.name)}</h4>
                    <p>{t(project.description)}</p>
                  </div>
                  <p className="academic-archive__stack">
                    {t(project.stack.map((technology) => t(technology)).join(" / "))}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="academic-archive__finish">
          <span className="academic-archive__stamp" aria-hidden="true">
            {t("Academic archive")}
          </span>
          <span className="academic-archive__trace" aria-hidden="true" />
          <span className="academic-archive__count">
            {projectCount} {t("projects")}
          </span>
        </div>
      </div>
    </section>
  );
}
