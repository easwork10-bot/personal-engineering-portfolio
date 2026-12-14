export const locales = ["en", "sv"] as const;
export type Locale = (typeof locales)[number];

export const portfolioPaths = [
  "/",
  "/work",
  "/academic",
  "/lab",
  "/experience",
  "/about",
  "/work/snabbprov/demo",
  "/work/snabbprov/demo/qr",
  "/work/flyttradar/demo",
] as const;

export type PortfolioPath = (typeof portfolioPaths)[number];
export type LocalizedPath = PortfolioPath | "/sv" | `/sv${Exclude<PortfolioPath, "/">}`;

export function localeFromPath(pathname: string): Locale {
  return pathname === "/sv" || pathname.startsWith("/sv/") ? "sv" : "en";
}

export function unlocalizedPath(pathname: string): string {
  const path = localeFromPath(pathname) === "sv" ? pathname.slice(3) : pathname;
  return path.replace(/\/$/, "") || "/";
}

export function portfolioPath(pathname: string): PortfolioPath {
  const path = unlocalizedPath(pathname);
  return portfolioPaths.find((candidate) => candidate === path) ?? "/";
}

export function localizedPath(path: PortfolioPath, locale: Locale): LocalizedPath {
  return locale === "en" ? path : path === "/" ? "/sv" : `/sv${path}`;
}
