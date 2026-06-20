import { HERO, SITE } from "../constants";

/**
 * Full-viewport hero with the main greeting.
 * Overlays the Three.js background and introduces the site.
 */
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-[800px]">
        {/* Handle */}
        <div className="mono text-[13px] text-white/30 tracking-[0.3em] uppercase mb-8">
          {SITE.handle}
        </div>

        {/* Main greeting */}
        <h1 className="text-[28px] sm:text-[40px] md:text-[52px] lg:text-[64px] font-[800] leading-[1.05] text-white">
          {HERO.greeting}
        </h1>

        <p className="text-[22px] sm:text-[26px] md:text-[30px] text-white/70 leading-[1.2] mt-4 font-[500]">
          {HERO.line2}
        </p>

        {/* Subtitle */}
        <p className="text-[15px] text-white/40 mono mt-8">
          {SITE.subtitle}
        </p>

        {/* Scroll indicator */}
        <div className="mt-12 animate-bounce">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-white/30 mx-auto"
          >
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>
  );
}
