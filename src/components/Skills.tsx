"use client";

import { skills } from "@/data/site";
import { Reveal, SectionHeading } from "./primitives";

type Variant = "amber" | "ink" | "panel" | "dashed";

const layout: { group: string; variant: Variant; span?: boolean }[] = [
  { group: "Backend", variant: "amber", span: true },
  { group: "Languages", variant: "ink" },
  { group: "Frontend & Mobile", variant: "panel" },
  { group: "Databases", variant: "panel" },
  { group: "Cloud & DevOps", variant: "ink" },
  { group: "CS Fundamentals", variant: "dashed", span: true },
];

const cardStyles: Record<Variant, string> = {
  amber: "bg-amber text-ink",
  ink: "bg-ink text-paper",
  panel: "bg-panel text-ink border border-ink",
  dashed: "bg-transparent text-ink border border-dashed border-ink-soft/60",
};

const chipStyles: Record<Variant, string> = {
  amber: "border-ink/40 hover:bg-ink hover:text-amber hover:border-ink",
  ink: "border-paper/30 text-paper/90 hover:bg-amber hover:text-ink hover:border-amber",
  panel: "border-line bg-paper text-ink-soft hover:bg-amber hover:text-ink hover:border-amber-deep",
  dashed: "border-line bg-panel text-ink-soft hover:bg-ink hover:text-paper hover:border-ink",
};

export default function Skills() {
  return (
    <section>
      <SectionHeading id="skills" kicker="My toolkit">
        Skills
      </SectionHeading>

      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {layout.map(({ group, variant, span }, gi) => {
          const data = skills.find((s) => s.group === group);
          if (!data) return null;
          return (
            <Reveal
              key={group}
              delay={gi * 0.06}
              className={span ? "sm:col-span-2" : ""}
            >
              <div
                className={`group/card h-full p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${cardStyles[variant]}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl uppercase leading-tight tracking-wide sm:text-3xl">
                    {group}
                  </h3>
                  <span
                    className={`font-display text-3xl leading-none sm:text-4xl ${
                      variant === "ink"
                        ? "text-amber"
                        : variant === "amber"
                          ? "text-panel"
                          : "text-amber-deep"
                    }`}
                  >
                    0{gi + 1}
                  </span>
                </div>
                <div
                  className={`my-5 h-px w-full ${
                    variant === "ink"
                      ? "bg-paper/20"
                      : variant === "amber"
                        ? "bg-ink/25"
                        : "bg-line"
                  }`}
                  aria-hidden
                />
                <div className="flex flex-wrap gap-2">
                  {data.items.map((item) => (
                    <span
                      key={item}
                      className={`cursor-default border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200 ${chipStyles[variant]}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
