import { Link } from "@tanstack/react-router";
import { ArrowRight, Linkedin, Mail, Phone } from "lucide-react";
import { NAV } from "@/components/navigation/portfolio-navigation";
import { PERSON } from "@/content/portfolio";
import { FooterEdgeGeometry } from "./FooterEdgeGeometry";
import "./footer.css";

const focusAreas = ["Software", "AI", "GIS", "Data", "Infrastructure"] as const;
const [emailName, emailDomain] = PERSON.contact.email.split("@");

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
            <p className="portfolio-footer__description">{PERSON.introduction}</p>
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
            <ul role="list">
              <li>
                <a
                  className="portfolio-footer__contact-link"
                  href={`mailto:${PERSON.contact.email}`}
                >
                  <Mail size={21} aria-hidden="true" />
                  <span>
                    {emailName}@<wbr />
                    {emailDomain}
                  </span>
                </a>
              </li>
              <li>
                <a
                  className="portfolio-footer__contact-link"
                  href={PERSON.contact.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={21} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  className="portfolio-footer__contact-link"
                  href={`tel:${PERSON.contact.internationalPhone}`}
                >
                  <Phone size={21} aria-hidden="true" />
                  <span>{PERSON.contact.phone}</span>
                </a>
              </li>
            </ul>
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
