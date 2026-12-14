import { AcademicArchive } from "@/components/academic/AcademicArchive";
import { AcademicHero } from "@/components/academic/AcademicHero";
import { AcademicStudyDetails } from "@/components/academic/AcademicStudyDetails";

export function AcademicPage() {
  return (
    <main>
      <div className="academic-thesis">
        <AcademicHero />
        <AcademicStudyDetails />
      </div>
      <AcademicArchive />
    </main>
  );
}
