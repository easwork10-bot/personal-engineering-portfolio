import { notFound } from "@tanstack/react-router";
import type { Locale, PortfolioPath } from "./locale";

export function validateRouteLanguage(language: string | undefined) {
  if (language !== undefined && language !== "sv") throw notFound();
}

export function languageRoute(path: PortfolioPath, locale: Locale) {
  const to = path === "/" ? ("/{-$language}" as const) : (`/{-$language}${path}` as const);
  return {
    to,
    params: { language: locale === "sv" ? "sv" : undefined },
  };
}
