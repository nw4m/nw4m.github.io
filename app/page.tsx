import { Background } from "@/components/layout/Background";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CardColumn } from "@/components/sections/CardColumn";
import { Hero } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { callToAction, footer, profile, sections, skills, tools } from "@/config/site";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Background />
      <Navbar />

      <section className="px-4 pb-4 pt-2 text-center sm:pt-4">
        <h1 className="font-garesin text-4xl font-normal tracking-[0.06em] text-white drop-shadow-[0_3px_18px_rgba(140,60,220,0.8)] sm:text-5xl lg:text-6xl">
          {profile.heading}
        </h1>
        <p className="mx-auto mt-2 max-w-md text-[11px] tracking-[0.3em] text-purple-200/70 sm:text-xs">
          {profile.tagline}
        </p>
      </section>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-5 px-4 pb-10 sm:px-6 lg:grid-cols-[1.55fr_1fr] lg:gap-6 lg:px-10 xl:gap-8">
        <div className="flex flex-col gap-5">
          <Hero />
          <TechStack />
        </div>

        <div className="flex flex-col gap-5 lg:h-full">
          <CardColumn title={sections.skills} cards={skills} />
          <CardColumn title={sections.tools} cards={tools} />

          <div className="flex items-center justify-center gap-4 pt-1 lg:mt-auto">
            <a
              href={callToAction.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-full px-10 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 active:scale-95"
            >
              {callToAction.label}
            </a>
            <span className="hidden text-[11px] tracking-wide text-purple-200/60 lg:inline">
              {footer.copyright}
            </span>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
