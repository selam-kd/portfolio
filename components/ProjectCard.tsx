
import type { IProject } from "@/data/projects";

export default function ProjectCard({
  project,
}: {
  project: IProject;
}) {
  const hasLink = Boolean(project.href);

  const inner = (
    <div className="group rounded-xl border border-[var(--border)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold tracking-tight">
          {project.name}
        </h3>

        {project.year && (
          <span className="shrink-0 text-xs text-[var(--muted)]">
            {project.year}
          </span>
        )}
      </div>

      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
        {project.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
          >
            {tag}
          </li>
        ))}
      </ul>

      {hasLink && (
        <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <span className="text-sm font-medium text-[var(--accent)] transition-colors group-hover:opacity-80">
            {project.actionLabel ||
              (project.download ? "Download" : "View Project")}
          </span>

          <span className="text-lg text-[var(--accent)] transition-transform group-hover:translate-x-1">
            {project.download ? "↓" : "↗"}
          </span>
        </div>
      )}
    </div>
  );

  if (!hasLink) return inner;

  return (
    <a
      href={project.href}
      target={project.download ? undefined : "_blank"}
      rel={project.download ? undefined : "noopener noreferrer"}
      download={project.download ? true : undefined}
      className="group block"
      aria-label={`${project.actionLabel || "View"}: ${project.name}`}
    >
      {inner}
    </a>
  );
}
