import { FlyttRadarWorkShowcase } from "@/components/work/FlyttRadarWorkShowcase";
import { SnabbprovFlyttRadarTransition } from "@/components/work/SnabbprovFlyttRadarTransition";
import { SnabbprovWorkShowcase } from "@/components/work/SnabbprovWorkShowcase";
import { WorkEndingTransition } from "@/components/work/WorkEndingTransition";

export function WorkPage() {
  return (
    <main className="work-page">
      <SnabbprovWorkShowcase />
      <SnabbprovFlyttRadarTransition />
      <FlyttRadarWorkShowcase />
      <WorkEndingTransition />
    </main>
  );
}
