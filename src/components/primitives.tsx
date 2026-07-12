"use client";

import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Fade-and-rise reveal on scroll, as a progressive enhancement: the element is
 * fully visible in the server HTML (so the page works even if JS never loads),
 * and is only hidden-then-animated once JS is actually running — and only if
 * it is still below the viewport at that moment.
 */
function useReveal<T extends HTMLElement>(delay = 0, distance = 32) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen (e.g. just after load) — leave it visible, no flash.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;

    el.style.opacity = "0";
    el.style.transform = `translateY(${distance}px)`;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.style.transition = `opacity 0.7s ${EASE} ${delay}s, transform 0.7s ${EASE} ${delay}s`;
        el.style.opacity = "1";
        el.style.transform = "none";
        io.disconnect();
      },
      { rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, distance]);

  return ref;
}

/** Editorial section heading with the dashed frame from the reference design. */
export function SectionHeading({
  children,
  id,
  kicker,
}: {
  children: ReactNode;
  id?: string;
  kicker?: string;
}) {
  const ref = useReveal<HTMLDivElement>(0, 24);
  return (
    <div id={id} className="scroll-mt-24">
      <div ref={ref} className="flex flex-col items-center gap-3">
        {kicker && (
          <span className="font-mono text-xs tracking-[0.35em] uppercase text-ink-soft">
            {kicker}
          </span>
        )}
        <h2 className="heading-frame font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-wide text-center">
          {children}
        </h2>
      </div>
    </div>
  );
}

/** Fade-and-rise reveal on scroll. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useReveal<HTMLDivElement>(delay);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Button that leans toward the cursor — the "magnetic" micro-interaction. */
export function MagneticButton({
  children,
  href,
  variant = "amber",
  className = "",
  newTab = false,
}: {
  children: ReactNode;
  href: string;
  variant?: "amber" | "ink" | "outline";
  className?: string;
  newTab?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: MouseEvent) => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    ref.current.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  };

  const styles = {
    amber: "bg-amber text-ink hover:bg-amber-deep",
    ink: "bg-ink text-paper hover:bg-black",
    outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  }[variant];

  return (
    <a
      ref={ref}
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noreferrer" : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em] transition-[background-color,color,transform] duration-300 ease-out will-change-transform ${styles} ${className}`}
    >
      {children}
    </a>
  );
}
