import Section from "../components/Section";
import ConstellationBorder from "../components/ConstellationBorder";
import { CONTACT } from "../constants";

/**
 * Contact + resume section.
 * Minimal: just email, GitHub, and a resume link.
 * Add more (LinkedIn, Twitter, etc.) by extending CONTACT.
 */
export default function ContactSection() {
  return (
    <Section id="contact" kicker="Contact" title="Get in Touch">
      <ConstellationBorder sectionId="contact" />
      <div className="max-w-[760px]">
        <p className="text-white/65 text-[16px] leading-[1.7] mb-10">
          I'm always happy to chat about ML, projects, or anything space-related.
          Feel free to reach out.
        </p>

        <div className="flex flex-wrap gap-3">
          {/* GitHub */}
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            className="card !px-5 !py-3 hover:border-cosmic-purple/40 transition-colors group"
          >
            <span className="mono text-[13px] text-white/70 group-hover:text-cosmic-purple transition-colors">
              GitHub →
            </span>
          </a>

          {/* Email */}
          {CONTACT.email && (
            <a
              href={`mailto:${CONTACT.email}`}
              className="card !px-5 !py-3 hover:border-cosmic-purple/40 transition-colors group"
            >
              <span className="mono text-[13px] text-white/70 group-hover:text-cosmic-purple transition-colors">
                Email →
              </span>
            </a>
          )}

          {/* Resume */}
          <a
            href={CONTACT.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="card !px-5 !py-3 hover:border-cosmic-pink/40 transition-colors group"
          >
            <span className="mono text-[13px] text-white/70 group-hover:text-cosmic-pink transition-colors">
              {CONTACT.resumeLabel} →
            </span>
          </a>
        </div>
      </div>
    </Section>
  );
}
