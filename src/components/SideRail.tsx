"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";

const items = [
  { label: "Home", id: "home" },
  { label: "About me", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

export default function SideRail() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      let current = "home";
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          current = id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-20 hidden self-start lg:block">
      <div className="relative z-10 ml-6 aspect-square w-52 overflow-hidden">
        <Image
          src="/sayan.png"
          alt={`${site.name} portrait`}
          fill
          sizes="13rem"
          className="object-cover grayscale"
        />
      </div>
      <div className="-mt-10 w-56 bg-amber px-8 pb-9 pt-14">
        <span className="mx-auto mb-5 block h-1.5 w-1.5 rounded-full bg-ink" aria-hidden />
        <ul className="space-y-4 text-center">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.3em] transition-all duration-300 ${
                  active === item.id
                    ? "text-panel [text-shadow:0_1px_2px_rgba(0,0,0,0.15)]"
                    : "text-ink hover:opacity-60"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="mx-auto mt-5 block h-1.5 w-1.5 rounded-full bg-ink" aria-hidden />
      </div>
    </div>
  );
}
