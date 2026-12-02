import { HeroSection } from "@/components/sections/HeroSection";
import { AboutJourneySection } from "@/components/sections/AboutJourneySection";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <main>
      {/* P2: Layered Editorial Hero */}
      <HeroSection />

      {/* P3: Warm Stone Journey + 8-Step Progression + 44px Curved Cap */}
      <AboutJourneySection />

      {/* P4: Interactive Scroll-Driven Projects Showcase */}
      <ProjectsShowcase />

      {/* P5: Experience, Engineering Ownership & Leadership */}
      <ExperienceSection />

      {/* P6: Editorial Certificate Exhibition */}
      <CredentialsSection />

      {/* P7: Verified Contact Finale Chapter */}
      <ContactSection />
    </main>
  );
}
