import type { IProject } from "@/data/projects";

export default function ProjectCard({ project }: { project: IProject }) {
  const hasLink = Boolean(project.href);

  const inner = (
    <div className="rounded-xl border border-[var(--border)] p-6 transition-colors hover:border-[var(--accent)]">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
        {hasLink && (
          <span className="shrink-0 text-sm text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
            Visit →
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
    </div>
  );

  if (!hasLink) return inner;

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      {inner}
    </a>
  );
}
