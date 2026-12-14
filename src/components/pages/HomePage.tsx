import { Hero } from "@/components/home/Hero";
import { HeroToWorkTransition } from "@/components/home/HeroToWorkTransition";
import { SelectedWork } from "@/components/home/SelectedWork";
import { AcademicSignalTransition } from "@/components/home/AcademicSignalTransition";
import { AcademicToExperienceTransition } from "@/components/home/AcademicToExperienceTransition";
import { ExperienceToAboutTransition } from "@/components/home/ExperienceToAboutTransition";

export function HomePage() {
  return (
    <main>
      <Hero />
      <HeroToWorkTransition />
      <SelectedWork />
      <AcademicSignalTransition />
      <AcademicToExperienceTransition />
      <ExperienceToAboutTransition />
    </main>
  );
}
