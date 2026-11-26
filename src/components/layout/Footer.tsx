import { Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap } from "lucide-react";
import { NAV } from "@/components/navigation/portfolio-navigation";
import { EDUCATION, PERSON } from "@/content/portfolio";
import { FooterEdgeGeometry } from "./FooterEdgeGeometry";
import "./footer.css";

const focusAreas = ["Software", "AI", "GIS", "Data", "Infrastructure"] as const;

export function Footer() {
  return (
    <footer className="portfolio-footer">
      <FooterEdgeGeometry />
      <div className="container-edit portfolio-footer__inner">
        <div className="label-mono portfolio-footer__rail" aria-hidden="true">
          <span>{PERSON.short} / Personal Portfolio</span>
          <span className="portfolio-footer__track" />
          <span>End</span>
        </div>

        <div className="portfolio-footer__columns">
          <div className="portfolio-footer__identity">
            <Link to="/" className="portfolio-footer__mark" aria-label={`${PERSON.name} — Home`}>
              {PERSON.short}
              <span>/</span>
            </Link>
            <p className="label-mono portfolio-footer__role">Software Engineer</p>
            <p className="portfolio-footer__description">
              Building full-stack products, AI agent tooling, geospatial systems and self-hosted
              infrastructure.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="portfolio-footer__navigation">
            <h2 className="label-mono portfolio-footer__heading">Navigation</h2>
            <ul role="list">
              {NAV.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    activeOptions={{ exact: true, includeSearch: false }}
                    className="label-mono portfolio-footer__link"
                  >
                    <span aria-hidden="true">{link.sectionId} /</span>
                    {link.label}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="portfolio-footer__contact">
            <h2 className="label-mono portfolio-footer__heading">Contact</h2>
            <p className="portfolio-footer__affiliation">
              <GraduationCap size={21} aria-hidden="true" />
              <span>{EDUCATION.university}</span>
            </p>
          </div>

          <div className="portfolio-footer__focus">
            <h2 className="label-mono portfolio-footer__heading">Focus</h2>
            <ul role="list" className="portfolio-footer__tags">
              {focusAreas.map((area) => (
                <li className="label-mono" key={area}>
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="label-mono portfolio-footer__baseline">
          <span>© 2026 {PERSON.name}</span>
          <span>{PERSON.education}</span>
        </div>
      </div>
    </footer>
  );
}
