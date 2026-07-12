"use client";

import { site } from "@/data/site";
import { MagneticButton, Reveal } from "./primitives";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="scroll-mt-24 bg-ink text-paper">
      <div className="px-6 py-14 sm:px-12 sm:py-20">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-paper/60">
            Have a project in mind?
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-[13vw] uppercase leading-[0.95] sm:text-7xl xl:text-8xl">
            Let&rsquo;s work <span className="text-stroke">together</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          <MagneticButton href={`mailto:${site.email}`}>
            {site.email}
          </MagneticButton>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-paper/15 pt-10 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">
              Phone
            </p>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="mt-2 block text-sm transition-colors hover:text-amber"
            >
              {site.phone}
            </a>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">
              Based in
            </p>
            <p className="mt-2 text-sm">{site.location}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">
              Socials
            </p>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {Object.entries(site.socials).map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm capitalize transition-colors hover:text-amber"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-paper/15">
        <div className="flex flex-col items-center justify-between gap-3 px-6 py-6 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/50 sm:flex-row sm:px-12">
          <p>
            © {year} {site.name}
          </p>
          <p>
            Designed &amp; built with Next.js <span className="text-amber">◆</span> GSAP{" "}
            <span className="text-amber">◆</span> Framer Motion
          </p>
        </div>
      </footer>
    </section>
  );
}
