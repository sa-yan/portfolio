"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";
import { MagneticButton } from "./primitives";

const railIcons = [
  {
    label: "GitHub",
    href: site.socials.github,
    path: "M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.72.5.1.68-.22.68-.49v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.4 9.4 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9v2.81c0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z",
  },
  {
    label: "LinkedIn",
    href: site.socials.linkedin,
    path: "M6.94 5a2 2 0 1 1-4-.02 2 2 0 0 1 4 .02ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z",
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    path: "M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.24.5 7.28 5.83a.75.75 0 0 0 .96 0L19.76 6H4.24ZM20 7.87l-6.57 5.26a2.75 2.75 0 0 1-3.43 0L4 7.87V18h16V7.87Z",
  },
  {
    label: "Phone",
    href: `tel:${site.phone.replace(/\s/g, "")}`,
    path: "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z",
  },
];

function RoleTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % site.roles.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={i === 0 ? false : { y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="whitespace-nowrap"
        >
          {site.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    // Elements are visible in the server HTML (so the page works without JS);
    // hide them here at runtime, then animate in.
    const ctx = gsap.context(() => {
      gsap.set("[data-hero='line']", { y: 80, opacity: 0 });
      gsap.set("[data-hero='fade']", { y: 24, opacity: 0 });
      gsap.set("[data-hero='photo']", { clipPath: "inset(0 0 0 100%)", scale: 1.08 });
      gsap.set("[data-hero='rail']", { x: 24, opacity: 0 });
      gsap
        .timeline({ delay: 1.6, defaults: { ease: "power4.out" } })
        .to("[data-hero='line']", { y: 0, opacity: 1, duration: 1, stagger: 0.12 })
        .to(
          "[data-hero='photo']",
          { clipPath: "inset(0 0 0 0%)", scale: 1, duration: 1.3, ease: "power3.inOut" },
          0
        )
        .to("[data-hero='fade']", { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, 0.8)
        .to("[data-hero='rail']", { x: 0, opacity: 1, duration: 0.7 }, 1);
    }, scope);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={scope} className="relative bg-panel">
      <div className="grid min-h-svh grid-cols-1 lg:grid-cols-2">
        {/* Left — white editorial panel; on phones it becomes a card overlapping the photo */}
        <div className="order-2 flex px-5 pb-20 sm:px-8 lg:order-1 lg:items-center lg:px-12 lg:pb-16 lg:pt-24 xl:pl-24">
          <div className="relative z-10 -mt-24 mx-auto w-full max-w-xl border border-ink bg-panel p-6 shadow-[10px_10px_0_var(--color-amber)] sm:p-9 lg:mx-0 lg:mt-0 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
            <div className="overflow-hidden">
              <p data-hero="line">
                <span className="inline-block border-b-4 border-amber pb-1 font-display text-xl uppercase tracking-widest sm:text-2xl">
                  Hi there!
                </span>
              </p>
            </div>
            <div className="overflow-hidden">
              <h1
                data-hero="line"
                className="mt-4 font-display text-[15vw] leading-[1.02] uppercase sm:text-7xl xl:text-8xl"
              >
                I&rsquo;m <span className="text-stroke">{site.firstName}</span>
              </h1>
            </div>
            <div className="overflow-hidden">
              <p
                data-hero="line"
                className="mt-4 inline-block bg-amber px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.25em]"
              >
                <RoleTicker />
              </p>
            </div>

            <p
              data-hero="fade"
              className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-soft"
            >
              {site.tagline}
            </p>

            <div data-hero="fade" className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton href="#about">More about me</MagneticButton>
              <MagneticButton href="#projects" variant="outline">
                See my work
              </MagneticButton>
            </div>

            {/* Social icons — phones only; desktop has the floating rail on the photo */}
            <div data-hero="fade" className="mt-9 flex items-center gap-3 lg:hidden">
              {railIcons.map((icon) => (
                <a
                  key={icon.label}
                  href={icon.href}
                  target={icon.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={icon.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink bg-amber text-ink transition-colors duration-300 active:bg-ink active:text-amber"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d={icon.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right — full-bleed grayscale portrait */}
        <div className="relative order-1 min-h-[58svh] overflow-hidden bg-ink lg:order-2 lg:min-h-full">
          <div data-hero="photo" className="absolute inset-0">
            <Image
              src="/sayan.png"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_30%] grayscale"
            />
            <div className="absolute inset-0 bg-ink/10" aria-hidden />
          </div>

          <div className="absolute right-5 top-20 bg-ink/90 px-4 py-2.5 lg:left-10 lg:right-auto lg:top-auto lg:bottom-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber">
              {site.location.split(",")[0]}, India
            </p>
          </div>

          {/* Yellow icon rail, like the reference */}
          <div
            data-hero="rail"
            className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-1 rounded-full bg-amber px-2 py-4 shadow-lg lg:flex"
          >
            {railIcons.map((icon) => (
              <a
                key={icon.label}
                href={icon.href}
                target={icon.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={icon.label}
                className="rounded-full p-2 text-ink transition-all duration-300 hover:bg-ink hover:text-amber"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                  <path d={icon.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/4 hidden -translate-x-1/2 lg:block">
        <div className="h-10 w-6 rounded-full border border-ink-soft/40 p-1.5">
          <div className="mx-auto h-2 w-1 animate-bounce rounded-full bg-amber-deep" />
        </div>
      </div>
    </section>
  );
}

