interface ProjectCardProps {
  title: string;
  description: string;
  status: "completed" | "in progress";
  tags: readonly string[];
}

/**
 * Card component for showcasing a project.
 * Designed to be simple and content-focused — no excessive styling.
 */
export default function ProjectCard({ title, description, status, tags }: ProjectCardProps) {
  return (
    <div className="card group">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-[20px] font-semibold text-white leading-snug">
          {title}
        </h3>
        <span
          className={`mono text-[10px] uppercase tracking-widest px-2 py-1 shrink-0 ${
            status === "completed"
              ? "text-cosmic-blue bg-cosmic-blue/10 border border-cosmic-blue/20"
              : "text-cosmic-pink bg-cosmic-pink/10 border border-cosmic-pink/20"
          }`}
        >
          {status}
        </span>
      </div>

      <p className="text-white/70 text-[15px] leading-[1.7] mb-4">
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="mono text-[11px] text-white/40 bg-white/[0.04] px-2.5 py-1"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
