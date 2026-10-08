import { KineticEdge } from "./KineticEdge";

/** Shared section entry point; uses fixed art-directed compositions. */
export type GeometryVariant = "hero" | "work" | "academic" | "about" | "infrastructure";

export function AmbientGeometry({
  variant,
  className,
}: {
  variant: GeometryVariant;
  className?: string;
}) {
  return <KineticEdge variant={variant} {...(className ? { className } : {})} />;
}
