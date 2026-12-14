import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { localizedPath, type Locale, type PortfolioPath } from "./locale";

const getOrigin = createIsomorphicFn()
  .server(() => {
    try {
      return getRequestUrl().origin;
    } catch {
      // Router-only rendering can run without a Start request context.
      return undefined;
    }
  })
  .client(() => window.location.origin);

export function languageLinks(path: PortfolioPath, locale: Locale) {
  const origin = getOrigin();
  const href = (language: Locale) => {
    const target = localizedPath(path, language);
    return origin ? new URL(target, origin).href : target;
  };
  return [
    { rel: "canonical", href: href(locale) },
    { rel: "alternate", hrefLang: "en", href: href("en") },
    { rel: "alternate", hrefLang: "sv", href: href("sv") },
    { rel: "alternate", hrefLang: "x-default", href: href("en") },
  ];
}

type PageMetadata = {
  title: string;
  description: string;
  type?: "website" | "article" | "profile";
};

export function pageHead(
  path: PortfolioPath,
  locale: Locale,
  { title, description, type = "website" }: PageMetadata,
) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:locale", content: locale === "sv" ? "sv_SE" : "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: languageLinks(path, locale),
  };
}
