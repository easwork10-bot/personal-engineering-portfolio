import { InfrastructureLabShowcase } from "@/components/lab/InfrastructureLabShowcase";
import { LabShowcase } from "@/components/lab/LabShowcase";

export function LabPage() {
  return (
    <main className="lab-page">
      <LabShowcase />
      <InfrastructureLabShowcase />
    </main>
  );
}
