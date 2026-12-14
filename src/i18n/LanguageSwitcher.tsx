import { Link, useLocation } from "@tanstack/react-router";
import { locales, portfolioPath } from "./locale";
import { languageRoute } from "./route-language";
import { useCopy, useLocale } from "./use-copy";

const names = { en: "English", sv: "Svenska" } as const;

export function LanguageSwitcher() {
  const t = useCopy();
  const locale = useLocale();
  const { pathname, hash } = useLocation();
  const path = portfolioPath(pathname);

  return (
    <div role="group" aria-label={t("Language")} className="site-language">
      {locales.map((language, index) => (
        <span key={language}>
          {index > 0 && <span aria-hidden="true">/</span>}
          <Link
            {...languageRoute(path, language)}
            search={true}
            hash={hash}
            resetScroll={false}
            activeOptions={{ exact: true, includeSearch: false }}
            aria-label={names[language]}
            aria-current={locale === language ? "true" : undefined}
            hrefLang={language}
            lang={language}
          >
            {language.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  );
}
