"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { navigationItems, sectionIds } from "@/data/navigation";
import { cn } from "@/lib/cn";
import {
  getActiveSectionId,
  useContinuousScroll,
} from "@/components/layout/ContinuousScroll";

export function PageSwipeNav() {
  const reduce = useReducedMotion();
  const { goNext } = useContinuousScroll();
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const root = document.getElementById("continuous-scroll");
    if (!root) return;

    const sync = () => {
      const id = getActiveSectionId(root);
      const next = sectionIds.indexOf(id);
      setIndex(next >= 0 ? next : 0);
    };

    sync();
    root.addEventListener("scroll", sync, { passive: true });
    return () => root.removeEventListener("scroll", sync);
  }, []);

  const next = index < sectionIds.length - 1 ? navigationItems[index + 1] : null;

  if (!next) return null;

  return (
    <div className="relative z-30 flex w-full shrink-0 justify-center border-t border-border-custom/25 bg-bg-primary px-3 py-1.5 sm:px-5 sm:py-2.5 md:py-3">
      <button
        type="button"
        onClick={goNext}
        aria-label={`Go to ${next.label}`}
        className={cn(
          "group inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 sm:flex-col sm:gap-1 sm:px-4 sm:py-1",
          "text-accent-green-text transition-colors duration-300 hover:text-accent-green",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-green/25"
        )}
      >
        <motion.span
          className="flex h-6 w-6 items-center justify-center rounded-full border border-border-custom/60 bg-bg-card shadow-soft sm:h-8 sm:w-8"
          animate={reduce ? undefined : { y: [0, 3, 0] }}
          transition={
            reduce ? undefined : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <ChevronDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.8} />
        </motion.span>
        <span className="font-body text-[9px] font-semibold uppercase tracking-[0.16em] sm:text-[10px] sm:tracking-[0.2em]">
          {next.label}
        </span>
      </button>
    </div>
  );
}
