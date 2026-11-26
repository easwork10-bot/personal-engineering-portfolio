import { SECTIONS } from "@/content/portfolio";

export const NAV = [
  { label: SECTIONS.work.label, to: "/work", sectionId: SECTIONS.work.sectionId },
  { label: SECTIONS.academic.label, to: "/academic", sectionId: SECTIONS.academic.sectionId },
  { label: SECTIONS.lab.label, to: "/lab", sectionId: SECTIONS.lab.sectionId },
  { label: SECTIONS.experience.label, to: "/experience", sectionId: SECTIONS.experience.sectionId },
  { label: SECTIONS.about.label, to: "/about", sectionId: SECTIONS.about.sectionId },
] as const;

export type PortfolioSection = (typeof NAV)[number]["to"];

const workDemoPaths = new Set([
  "/work/snabbprov/demo",
  "/work/snabbprov/demo/qr",
  "/work/flyttradar/demo",
]);

export function getCurrentPortfolioLink(
  pathname: string,
  homeSection: PortfolioSection | null,
): { to: PortfolioSection; current: "page" | "location" } | null {
  const path = pathname.replace(/\/$/, "") || "/";
  if (path === "/") {
    return homeSection ? { to: homeSection, current: "location" } : null;
  }

  const page = NAV.find((item) => item.to === path);
  if (page) return { to: page.to, current: "page" };
  if (workDemoPaths.has(path)) return { to: "/work", current: "location" };
  return null;
}
