import { InfrastructureCluster } from "./InfrastructureCluster";
import { AboutCluster } from "./AboutCluster";
import { academicLeftTiles, academicRightTiles } from "./academic-tiles";
import { workLeftTiles, workRightTiles } from "./work-tiles";
import { IsometricTile } from "./IsometricTile";
import { heroLeftTiles, heroRightTiles } from "./hero-tiles";
import { InteractiveTile, useTilePointer } from "./tile-interaction";
import { cn } from "@/lib/utils";

function HeroLeftCluster() {
  const tiles = heroLeftTiles;
  const pointer = useTilePointer();

  const orderedTiles = [...tiles].sort(
    (a, b) => (a.y ?? 0) - (b.y ?? 0) || (a.x ?? 0) - (b.x ?? 0),
  );

  return (
    <svg
      ref={pointer.ref}
      viewBox="0 0 260 650"
      width="260"
      height="650"
      className="overflow-visible"
      aria-hidden="true"
    >
      {orderedTiles.map((tile, i) => (
        <InteractiveTile key={i} tile={tile} pointer={pointer}>
          <IsometricTile tile={tile} size={46} depth={0.28} />
        </InteractiveTile>
      ))}
    </svg>
  );
}

function HeroRightCluster() {
  const tiles = heroRightTiles;
  const pointer = useTilePointer();

  const orderedTiles = [...tiles].sort(
    (a, b) => (a.y ?? 0) - (b.y ?? 0) || (a.x ?? 0) - (b.x ?? 0),
  );

  return (
    <svg
      ref={pointer.ref}
      viewBox="0 0 290 700"
      width="290"
      height="700"
      className="overflow-visible"
      aria-hidden="true"
    >
      {orderedTiles.map((tile, i) => (
        <InteractiveTile key={i} tile={tile} pointer={pointer}>
          <IsometricTile tile={tile} size={46} depth={0.28} />
        </InteractiveTile>
      ))}
    </svg>
  );
}

function WorkLeftCluster() {
  const pointer = useTilePointer();
  const tiles = [...workLeftTiles].sort(
    (a, b) => (a.y ?? 0) - (b.y ?? 0) || (a.x ?? 0) - (b.x ?? 0),
  );
  return (
    <svg
      ref={pointer.ref}
      viewBox="0 0 210 240"
      width="210"
      height="240"
      className="overflow-visible"
      aria-hidden="true"
    >
      {tiles.map((tile, i) => (
        <InteractiveTile key={i} tile={tile} pointer={pointer}>
          <IsometricTile tile={tile} size={46} depth={0.22} />
        </InteractiveTile>
      ))}
    </svg>
  );
}

function WorkRightCluster() {
  const pointer = useTilePointer();
  const tiles = [...workRightTiles].sort(
    (a, b) => (a.y ?? 0) - (b.y ?? 0) || (a.x ?? 0) - (b.x ?? 0),
  );
  return (
    <svg
      ref={pointer.ref}
      viewBox="0 0 310 240"
      width="310"
      height="240"
      className="overflow-visible"
      aria-hidden="true"
    >
      {tiles.map((tile, i) => (
        <InteractiveTile key={i} tile={tile} pointer={pointer}>
          <IsometricTile tile={tile} size={46} depth={0.22} />
        </InteractiveTile>
      ))}
    </svg>
  );
}

function AcademicLeftCluster() {
  const pointer = useTilePointer();
  const tiles = [...academicLeftTiles].sort(
    (a, b) => (a.y ?? 0) - (b.y ?? 0) || (a.x ?? 0) - (b.x ?? 0),
  );
  return (
    <svg
      ref={pointer.ref}
      viewBox="0 0 220 185"
      width="220"
      height="185"
      className="overflow-visible"
      aria-hidden="true"
    >
      {tiles.map((tile, i) => (
        <InteractiveTile key={i} tile={tile} pointer={pointer}>
          <IsometricTile tile={tile} size={46} depth={0.23} />
        </InteractiveTile>
      ))}
    </svg>
  );
}

function AcademicRightCluster() {
  const pointer = useTilePointer();
  const tiles = [...academicRightTiles].sort(
    (a, b) => (a.y ?? 0) - (b.y ?? 0) || (a.x ?? 0) - (b.x ?? 0),
  );
  return (
    <svg
      ref={pointer.ref}
      viewBox="0 0 220 185"
      width="220"
      height="185"
      className="overflow-visible"
      aria-hidden="true"
    >
      {tiles.map((tile, i) => (
        <InteractiveTile key={i} tile={tile} pointer={pointer}>
          <IsometricTile tile={tile} size={46} depth={0.23} />
        </InteractiveTile>
      ))}
    </svg>
  );
}

export function KineticEdge({
  variant,
  className,
}: {
  variant: "hero" | "work" | "academic" | "about" | "infrastructure";
  className?: string;
}) {
  if (variant === "hero") {
    return (
      <>
        <div className={cn("kinetic-edge-left kinetic-edge-hero", className)}>
          <HeroLeftCluster />
        </div>
        <div className={cn("kinetic-edge-right kinetic-edge-hero", className)}>
          <HeroRightCluster />
        </div>
      </>
    );
  }

  if (variant === "work") {
    return (
      <>
        <div className={cn("kinetic-edge-left kinetic-edge-work", className)}>
          <WorkLeftCluster />
        </div>
        <div className={cn("kinetic-edge-right kinetic-edge-work", className)}>
          <WorkRightCluster />
        </div>
      </>
    );
  }

  if (variant === "academic") {
    return (
      <>
        <div className={cn("kinetic-edge-left kinetic-edge-academic", className)}>
          <AcademicLeftCluster />
        </div>
        <div className={cn("kinetic-edge-right kinetic-edge-academic", className)}>
          <AcademicRightCluster />
        </div>
      </>
    );
  }

  if (variant === "about") {
    return (
      <>
        <div className={cn("kinetic-edge-left kinetic-edge-about", className)}>
          <AboutCluster side="left" />
        </div>
        <div className={cn("kinetic-edge-right kinetic-edge-about", className)}>
          <AboutCluster side="right" />
        </div>
      </>
    );
  }

  if (variant === "infrastructure") {
    return (
      <>
        <div className={cn("kinetic-edge-left kinetic-edge-infrastructure", className)}>
          <InfrastructureCluster side="left" />
        </div>
        <div className={cn("kinetic-edge-right kinetic-edge-infrastructure", className)}>
          <InfrastructureCluster side="right" />
        </div>
      </>
    );
  }

  return null;
}
