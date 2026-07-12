"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/data/site";
import { Reveal, SectionHeading } from "./primitives";

gsap.registerPlugin(ScrollTrigger);

const facts = [
  { label: "Based in", value: "Kolkata, India" },
  { label: "Education", value: "B.E. IT — Jadavpur University '26" },
  { label: "Currently", value: "Open to SDE roles & freelance" },
];

const services = [
  {
    title: "Backend Engineering",
    body: "Production-grade APIs with Spring Boot, Node.js, WebSockets and WebRTC — JWT auth, rate limiting, and architecture that scales.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="m8 10 3 2.5L8 15" />
        <path d="M13 15h4" />
      </>
    ),
  },
  {
    title: "Frontend & Mobile",
    body: "Fast, polished interfaces with React, React Native and Expo — from admin dashboards to cross-platform apps shipped with EAS.",
    icon: (
      <>
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18.5h2" />
      </>
    ),
  },
  {
    title: "Cloud & DevOps",
    body: "Dockerized deployments on Render with Supabase PostgreSQL, Cloudinary media pipelines and CI-friendly workflows.",
    icon: (
      <>
        <path d="M7 18a4.5 4.5 0 1 1 .84-8.92 6 6 0 0 1 11.55 2.1A3.5 3.5 0 0 1 18.5 18H7Z" />
      </>
    ),
  },
];

/** Marker-highlighted phrase inside the lead statement. */
function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-amber/80 box-decoration-clone px-1.5 py-0.5">{children}</span>
  );
}

function Stats() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        if (reduced) return; // SSR HTML already shows the final value
        el.textContent = "0";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 bg-ink p-2 sm:grid-cols-4">
      {site.stats.map((s) => (
        <div
          key={s.label}
          className="flex flex-col items-center gap-1.5 border border-dashed border-paper/15 px-4 py-8 [margin:-0.5px]"
        >
          <p className="font-display text-4xl text-amber sm:text-5xl">
            {s.plain ? (
              <span>{s.value}</span>
            ) : (
              <>
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </>
            )}
          </p>
          <p className="text-center font-mono text-[9px] uppercase tracking-[0.2em] text-paper/70">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section className="bg-panel px-6 py-12 sm:px-12 sm:py-16">
      <SectionHeading id="about" kicker="Who I am">
        About me
      </SectionHeading>

      {/* Portrait — phones only; desktop shows it in the sticky side rail */}
      <Reveal className="mt-12 lg:hidden">
        <div className="relative mx-auto w-fit">
          <div className="absolute -left-3 -top-3 h-full w-full bg-amber" aria-hidden />
          <div className="relative aspect-square w-56 overflow-hidden sm:w-64">
            <Image
              src="/sayan.png"
              alt={`${site.name} portrait`}
              fill
              sizes="16rem"
              className="object-cover grayscale"
            />
          </div>
          <div className="absolute -bottom-3 -right-3 bg-ink px-3 py-1.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-amber">
              {site.firstName} — {site.role}
            </p>
          </div>
        </div>
      </Reveal>

      {/* Lead statement */}
      <Reveal className="mt-14">
        <p className="max-w-3xl text-xl leading-[1.6] font-medium sm:text-2xl">
          I&rsquo;m <strong>{site.name}</strong> — a final-year IT student at{" "}
          <Mark>Jadavpur University</Mark> and a builder at heart, happiest when an
          idea graduates into <Mark>something people actually use</Mark>.
        </p>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
          I care about the parts users never see — resilient APIs, airtight
          authentication, and apps that keep working on flaky networks. When I&rsquo;m
          not engineering, I&rsquo;m out with a camera: landscape and street photography
          since 2024, which is where the patience and eye for detail come from.
        </p>
      </Reveal>

      {/* Quick facts */}
      <Reveal delay={0.08} className="mt-10">
        <div className="grid grid-cols-1 border-y border-dashed border-ink-soft/40 sm:grid-cols-3">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`px-1 py-5 sm:px-6 ${
                i > 0 ? "border-t border-dashed border-ink-soft/40 sm:border-t-0 sm:border-l" : ""
              } ${i === 0 ? "sm:pl-0" : ""}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-soft">
                {f.label}
              </p>
              <p className="mt-1.5 text-sm font-medium">{f.value}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Stats band */}
      <Reveal delay={0.1} className="mt-12">
        <Stats />
      </Reveal>

      {/* What I do */}
      <div className="mt-14">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-2xl uppercase tracking-wide">What I do?</p>
          <a
            href="#projects"
            className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-ink-soft underline decoration-amber-deep decoration-2 underline-offset-4 transition-colors hover:text-ink sm:block"
          >
            See it in the work →
          </a>
        </div>
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {services.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="group h-full border border-line p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[6px_6px_0_var(--color-amber)]">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center border border-ink bg-paper transition-colors duration-300 group-hover:bg-amber">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 fill-none stroke-ink"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      {item.icon}
                    </svg>
                  </span>
                  <span className="font-display text-2xl text-line transition-colors duration-300 group-hover:text-amber-deep">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
