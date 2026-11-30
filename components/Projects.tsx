import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section className="mt-20">
      <h2 className="text-sm font-medium uppercase tracking-widest text-[var(--muted)]">
        Projects
      </h2>
      <div className="mt-8 flex flex-col gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
