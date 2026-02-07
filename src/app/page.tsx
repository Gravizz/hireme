import HeroBackground from '@/components/ui/HeroBackground';
import TechMarquee from '@/components/ui/TechMarquee';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ResumeSection from '@/components/sections/ResumeSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden font-sans selection:bg-primary/30 pt-16">
      <HeroBackground />

      <main className="flex flex-1 flex-col">
        <HeroSection />

        {/* MARQUEE SECTION */}
        <section className="w-full border-y border-border/40 bg-background/50 backdrop-blur-sm">
          <div className="py-6">
            <TechMarquee />
          </div>
        </section>

        <ProjectsSection />
        <ResumeSection />
        <ContactSection />
      </main>
    </div>
  );
}
