import Hero from "@/components/hero/Hero";

export default function Home() {
  return (
    <main className="relative w-full">
      <Hero />

      {/* Placeholder for the DNA→particle→silhouette transition + next sections.
          Built section-by-section next. */}
      <section
        id="evolution"
        className="relative flex min-h-screen items-center justify-center border-t border-cyan/10 bg-abyss"
      >
        <div className="glass glow-border rounded-2xl px-10 py-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan/60">
            next sequence loading
          </p>
          <p className="mt-3 text-lg text-white/70">
            DNA Timeline · About · Skills · Projects · Experience · Resume ·
            Contact
          </p>
        </div>
      </section>
    </main>
  );
}
