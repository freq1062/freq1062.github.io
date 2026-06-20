import Section from "../components/Section";
import ConstellationBorder from "../components/ConstellationBorder";
import { ABOUT } from "../constants";

/**
 * Brief intro section — who I am, what I do.
 * Written to feel genuine and not self-aggrandizing.
 */
export default function AboutSection() {
  return (
    <Section id="about" kicker="About" title="Who I Am">
      <ConstellationBorder sectionId="about" />
      <div className="space-y-5 text-white/85 text-[17px] md:text-[18px] leading-[1.7] max-w-[760px]">
        {ABOUT.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-10">
        <div className="mono text-[11px] uppercase tracking-widest text-cosmic-purple mb-3">
          Things I care about
        </div>
        <div className="flex flex-wrap gap-2">
          {ABOUT.interests.map((interest) => (
            <span
              key={interest}
              className="mono text-[13px] text-white/60 bg-white/[0.04] px-3 py-1.5 border border-white/[0.06]"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
