// Both Lab features are nested in the Work wrapper on the homepage.
export const HOME_SECTIONS = [
  ["/work", "#work"],
  ["/academic", "#academic"],
  ["/lab", "#lab"],
  ["/lab", "section[aria-labelledby='infra-feature-title']"],
  ["/experience", "#experience"],
  ["/about", "#about"],
] as const;

export type HomeSection = (typeof HOME_SECTIONS)[number][0];

export function getActiveHomeSection(
  sections: readonly { path: HomeSection; top: number }[],
  activationLine: number,
): HomeSection | null {
  let active: HomeSection | null = null;
  let closest = -Infinity;
  for (const { path, top } of sections) {
    if (top <= activationLine && top > closest) {
      closest = top;
      active = path;
    }
  }
  return active;
}
