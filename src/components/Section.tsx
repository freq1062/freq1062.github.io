import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  kicker?: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Reusable section container.
 * Clean — no glass pane (constellation borders replace it).
 */
export default function Section({
  id,
  kicker,
  title,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`relative mb-16 md:mb-20 ${className}`}>
      <div className="max-w-[920px] mx-auto px-6 lg:px-10 py-28 lg:py-36">
        <header className="mb-12 lg:mb-16">
          {kicker && (
            <div className="mono text-[12px] uppercase tracking-[0.25em] text-cosmic-purple mb-3">
              {kicker}
            </div>
          )}
          <h2 className="h-display text-[36px] sm:text-[48px] lg:text-[60px] text-white leading-[0.95]">
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}
