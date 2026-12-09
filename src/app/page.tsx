import { HeroSection } from "@/components/HeroSection";
import { StickyShowcase } from "@/components/StickyShowcase";
import { AppCatalog } from "@/components/AppCatalog";
import { AboutSection } from "@/components/AboutSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { TeamSection } from "@/components/TeamSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StickyShowcase />
      <AppCatalog />
      <AboutSection />
      <PhilosophySection />
      <TeamSection />
    </>
  );
}
