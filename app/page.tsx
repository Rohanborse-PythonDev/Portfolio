import Hero from "@/components/hero/Hero";
import TimelineSection from "@/components/timeline/TimelineSection";
import AboutSection from "@/components/about/AboutSection";
import SkillsSection from "@/components/skills/SkillsSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import ExperienceSection from "@/components/experience/ExperienceSection";

export default function Home() {
  return (
    <main className="relative w-full">
      <Hero />
      <TimelineSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />

      {/* Placeholder for remaining sections — built section-by-section next. */}
      <section
        id="evolution"
        className="relative flex min-h-[60vh] items-center justify-center border-t border-cyan/10 bg-abyss"
      >
        <div className="glass glow-border rounded-2xl px-10 py-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan/60">
            next sequence loading
          </p>
          <p className="mt-3 text-lg text-white/70">
            Resume · Contact
          </p>
        </div>
      </section>
    </main>
  );
}
