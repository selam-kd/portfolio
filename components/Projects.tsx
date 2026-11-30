import { projects } from "@/data/projects";
import { ProjectThumb } from "./ProjectThumb";

export default function Projects() {
  return (
    <section id="work" className="mt-28 scroll-mt-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-4xl tracking-[-0.03em] text-cloud sm:text-6xl">Selected work</h2>
        <p className="max-w-xs text-haze">A few things I&apos;ve built. More on my GitHub.</p>
      </div>

      <ul className="mt-12">
        {projects.map((p, i) => {
          const card = (
            <div className="glass-card group grid gap-8 rounded-[2.5rem] p-6 sm:p-8 md:grid-cols-[1fr_1.1fr] md:items-stretch">
              <div className="flex flex-col">
                <div className="flex flex-wrap gap-2">
                  {p.year && <span className="glass rounded-full px-3.5 py-1.5 text-sm text-cloud">{p.year}</span>}
                  {p.role && <span className="glass rounded-full px-3.5 py-1.5 text-sm text-cloud">{p.role}</span>}
                </div>
                <h3 className="mt-8 text-3xl tracking-[-0.02em] text-cloud sm:text-4xl">{p.name}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-haze">{p.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-cloud/80"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {p.href && (
                  <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-cloud px-5 py-3 text-sm font-semibold text-night md:mt-auto">
                    View project
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden
                    >
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </span>
                )}
              </div>
              <ProjectThumb image={p.image} alt={p.name} className="h-60 sm:h-80" />
            </div>
          );

          return (
            <li key={p.name} className="sticky mb-6" style={{ top: `${1.5 + i * 0.9}rem` }}>
              {p.href ? (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="block">
                  {card}
                </a>
              ) : (
                card
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}