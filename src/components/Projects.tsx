"use client";

import { projects, type Project } from "@/data/site";
import { Reveal, SectionHeading } from "./primitives";

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  const isYellow = project.accent === "yellow";
  return (
    <Reveal>
      <article
        className={`group grid grid-cols-1 overflow-hidden border border-ink lg:grid-cols-2 ${
          flip ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* Visual panel — typographic poster in place of screenshots */}
        <div
          className={`relative flex min-h-72 flex-col justify-between overflow-hidden p-8 ${
            isYellow ? "bg-amber text-ink" : "bg-ink text-paper"
          }`}
        >
          <span className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[11rem] leading-none opacity-[0.12] transition-transform duration-700 group-hover:-translate-y-4">
            {project.index}
          </span>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] opacity-70">
            {project.period}
          </p>
          <div>
            <h3 className="font-display text-5xl uppercase leading-none tracking-wide sm:text-6xl">
              {project.title}
            </h3>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.25em] opacity-80">
              {project.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
                  isYellow ? "border-ink/40" : "border-paper/40"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between gap-6 bg-panel p-8">
          <div>
            <p className="text-base leading-relaxed">{project.description}</p>
            <ul className="mt-5 space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-amber-deep" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-4">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] underline decoration-amber-deep decoration-2 underline-offset-4 transition-colors hover:text-amber-deep"
              >
                {link.label}
                <span className="transition-transform duration-300 group-hover/link:translate-x-1">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section>
      <SectionHeading id="projects" kicker="Selected work">
        Projects
      </SectionHeading>
      <div className="mt-14 space-y-10">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
