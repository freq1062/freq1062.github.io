import Section from "../components/Section";
import ConstellationBorder from "../components/ConstellationBorder";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../constants";

/**
 * Project showcase section.
 * Each project is rendered as a card. Adding a new project
 * is just adding an entry to PROJECTS in constants.ts.
 */
export default function ProjectsSection() {
  return (
    <Section id="projects" kicker="Projects" title="What I'm Building">
      <ConstellationBorder sectionId="projects" />
      <div className="space-y-4">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            status={project.status}
            tags={project.tags}
          />
        ))}
      </div>
    </Section>
  );
}
