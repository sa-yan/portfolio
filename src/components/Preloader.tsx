"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) document.body.style.overflow = "hidden";
    const t = setTimeout(
      () => {
        setDone(true);
        document.body.style.overflow = "";
      },
      reduced ? 0 : 1500
    );
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="preloader-fallback pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          aria-hidden
        >
          <div className="overflow-hidden">
            <p className="preloader-name font-display uppercase tracking-wide text-paper text-3xl sm:text-5xl">
              {site.name.split(" ")[0]}{" "}
              <span className="text-amber">{site.name.split(" ")[1]}</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
