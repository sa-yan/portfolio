"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled && !open ? "nav-scrolled" : ""
      }`}
    >
      <nav className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className={`font-display text-xl tracking-wide uppercase transition-colors duration-300 ${
            open ? "text-paper" : ""
          }`}
        >
          Sayan<span className="text-amber-deep">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-amber-deep transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${site.email}`}
              className="rounded-full bg-ink px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper transition-colors hover:bg-amber-deep hover:text-ink"
            >
              Hire me
            </a>
          </li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-0.5 w-6 transition-all duration-300 ${
              open ? "translate-y-1 rotate-45 bg-paper" : "bg-ink"
            }`}
          />
          <span
            className={`h-0.5 w-6 transition-all duration-300 ${
              open ? "-translate-y-1 -rotate-45 bg-paper" : "bg-ink"
            }`}
          />
        </button>
      </nav>

      {/* Full-screen menu — phones only */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 flex flex-col bg-ink pt-16 md:hidden"
          >
            <ul className="flex flex-1 flex-col justify-center px-8">
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b border-paper/10">
                  <motion.a
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%", transition: { duration: 0.25, delay: 0 } }}
                    transition={{
                      duration: 0.6,
                      delay: 0.25 + i * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className="font-mono text-[10px] tracking-[0.3em] text-amber">
                      0{i + 1}
                    </span>
                    <span className="font-display text-4xl uppercase tracking-wide text-paper transition-colors group-active:text-amber">
                      {l.label}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="px-8 pb-10"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">
                Get in touch
              </p>
              <a
                href={`mailto:${site.email}`}
                onClick={() => setOpen(false)}
                className="mt-2 block font-mono text-sm text-amber underline decoration-amber/40 underline-offset-4"
              >
                {site.email}
              </a>
              <div className="mt-5 flex gap-6">
                {Object.entries(site.socials).map(([name, href]) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/70"
                  >
                    {name}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
