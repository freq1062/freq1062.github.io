import Section from "../components/Section";
import ConstellationBorder from "../components/ConstellationBorder";
import { BLOG, SITE } from "../constants";

/**
 * Section linking to the self-hosted blog.
 * Simple card with a description and a link-out.
 */
export default function BlogSection() {
  return (
    <Section id="blog" kicker="Writing" title="Blog">
      <ConstellationBorder sectionId="blog" />
      <div className="max-w-[760px]">
        <p className="text-white/85 text-[17px] md:text-[18px] leading-[1.7] mb-6">
          {BLOG.description}
        </p>

        <a
          href={BLOG.url}
          target="_blank"
          rel="noopener noreferrer"
          className="card inline-flex items-center gap-3 group !px-6 !py-4 hover:border-cosmic-purple/40 transition-colors"
        >
          <span className="mono text-[14px] text-white/80 group-hover:text-cosmic-purple transition-colors">
            Visit the blog →
          </span>
          <span className="mono text-[10px] text-white/30">
            {SITE.handle}
          </span>
        </a>
      </div>
    </Section>
  );
}
