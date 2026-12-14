import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { ArrowRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { NAV } from "@/components/navigation/portfolio-navigation";
import { PERSON } from "@/content/portfolio";
import { FooterEdgeGeometry } from "./FooterEdgeGeometry";
import "./footer.css";

const focusAreas = ["Software", "AI", "GIS", "Data", "Infrastructure"] as const;
const [emailName, emailDomain] = PERSON.contact.email.split("@");

export function Footer() {
  const t = useCopy();
  return (
    <footer className="portfolio-footer">
      <FooterEdgeGeometry />
      <div className="container-edit portfolio-footer__inner">
        <div className="label-mono portfolio-footer__rail" aria-hidden="true">
          <span>
            {PERSON.short} {t("/ Personal Portfolio")}
          </span>
          <span className="portfolio-footer__track" />
          <span>{t("End")}</span>
        </div>

        <div className="portfolio-footer__columns">
          <div className="portfolio-footer__identity">
            <LocalizedLink
              to="/"
              className="portfolio-footer__mark"
              aria-label={t("{name} — Home", { name: PERSON.name })}
            >
              {PERSON.short}
              <span>/</span>
            </LocalizedLink>
            <p className="label-mono portfolio-footer__role">{t("Software Engineer")}</p>
            <p className="portfolio-footer__description">{t(PERSON.introduction)}</p>
          </div>

          <nav aria-label={t("Footer navigation")} className="portfolio-footer__navigation">
            <h2 className="label-mono portfolio-footer__heading">{t("Navigation")}</h2>
            <ul role="list">
              {NAV.map((link) => (
                <li key={link.to}>
                  <LocalizedLink
                    to={link.to}
                    activeOptions={{ exact: true, includeSearch: false }}
                    className="label-mono portfolio-footer__link"
                  >
                    <span aria-hidden="true">{link.sectionId} /</span>
                    {t(link.label)}
                    <ArrowRight size={18} aria-hidden="true" />
                  </LocalizedLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="portfolio-footer__contact">
            <h2 className="label-mono portfolio-footer__heading">{t("Contact")}</h2>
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
                  href={PERSON.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={21} aria-hidden="true" />
                  <span>GitHub</span>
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
            <h2 className="label-mono portfolio-footer__heading">{t("Focus")}</h2>
            <ul role="list" className="portfolio-footer__tags">
              {focusAreas.map((area) => (
                <li className="label-mono" key={area}>
                  {t(area)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="label-mono portfolio-footer__baseline">
          <span>© 2026 {PERSON.name}</span>
          <span>{t(PERSON.education)}</span>
        </div>
      </div>
    </footer>
  );
}
