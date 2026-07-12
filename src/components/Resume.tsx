"use client";

import { education, profiles, site } from "@/data/site";
import { MagneticButton, Reveal, SectionHeading } from "./primitives";

export default function Resume() {
  return (
    <section className="bg-panel px-6 py-12 sm:px-12 sm:py-16">
      <div>
        <SectionHeading id="resume" kicker="Background">
          Resume
        </SectionHeading>

        <div className="mt-14 grid grid-cols-1 gap-14 xl:grid-cols-2">
          {/* Education timeline */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-ink-soft">
              Education
            </p>
            <div className="mt-8 space-y-10 border-l border-dashed border-ink-soft/50 pl-8">
              {education.map((e, i) => (
                <Reveal key={e.school} delay={i * 0.08}>
                  <div className="relative">
                    <span className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rotate-45 bg-amber-deep" />
                    <p className="inline-block bg-amber px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.25em]">
                      {e.period}
                    </p>
                    <h3 className="mt-3 font-display text-2xl uppercase tracking-wide">
                      {e.school}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">{e.place}</p>
                    <p className="mt-2 text-sm leading-relaxed">
                      {e.degree} — <strong>{e.detail}</strong>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Coding profiles */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-ink-soft">
              Achievements &amp; coding profiles
            </p>
            <Reveal className="mt-8">
              <p className="text-lg leading-relaxed">
                <strong>500+ problems solved</strong> across competitive programming
                platforms — a daily habit of sharpening fundamentals.
              </p>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profiles.map((p, i) => (
                <Reveal key={p.platform} delay={i * 0.08}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block h-full border border-ink bg-paper p-6 transition-colors duration-300 hover:bg-ink hover:text-paper"
                  >
                    <p className="font-display text-4xl text-amber-deep transition-colors group-hover:text-amber">
                      {p.count}
                    </p>
                    <p className="mt-2 font-display text-lg uppercase tracking-wide">
                      {p.platform}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-soft transition-colors group-hover:text-paper/70">
                      {p.focus}
                    </p>
                  </a>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.15} className="mt-8">
              <div className="border border-dashed border-ink-soft/50 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-soft">
                  Beyond the keyboard
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  <strong>Outdoor photographer</strong> since 2024 — landscape and street
                  photography that trains the same muscles good software needs: patience,
                  timing, and attention to detail.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-14 flex flex-col items-center gap-3 border-t border-dashed border-ink-soft/40 pt-10">
          <MagneticButton href={site.resumeUrl} newTab>
            View full resume
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-none stroke-current"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M12 4v12m0 0 5-5m-5 5-5-5" />
              <path d="M5 20h14" />
            </svg>
          </MagneticButton>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-soft">
            PDF — opens in a new tab
          </p>
        </Reveal>
      </div>
    </section>
  );
}
