"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

const BINARY = "01";

function scrambleChar(finalChar: string, progress: number) {
  if (finalChar === " ") return " ";
  if (progress >= 1) return finalChar;
  return BINARY[Math.floor(Math.random() * BINARY.length)]!;
}

interface DecryptNameProps {
  text?: string;
  className?: string;
}

export function DecryptName({
  text = "Kartikeya Joshi",
  className,
}: DecryptNameProps) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = React.useState(text);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!mounted) return;

    if (reduce) {
      setDisplay(text);
      return;
    }

    setDisplay(text.replace(/[^\s]/g, "0"));

    let frame = 0;
    const chars = text.split("");
    const totalFrames = 72;
    const settleStart = 14;
    let timer = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      frame += 1;

      const next = chars.map((char, index) => {
        if (char === " ") return " ";
        const unlockAt =
          settleStart + Math.floor((index / Math.max(chars.length - 1, 1)) * 40);
        const localProgress = Math.min(1, Math.max(0, (frame - unlockAt) / 8));
        return scrambleChar(char, localProgress);
      });

      setDisplay(next.join(""));

      if (frame < totalFrames) {
        timer = window.setTimeout(tick, 48);
      } else {
        setDisplay(text);
      }
    };

    timer = window.setTimeout(tick, 220);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [text, reduce, mounted]);

  return (
    <h1
      className={cn(
        "select-none break-words font-display text-[2rem] font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-[2.5rem] lg:text-[2.75rem] xl:text-[3.25rem]",
        className
      )}
      aria-label={text}
    >
      <span aria-hidden="true" className="inline">
        {display.split("").map((char, i) => {
          const isBit = char === "0" || char === "1";
          const isSpace = char === " ";

          if (isSpace) {
            return (
              <span key={i} className="inline-block w-[0.35em]">
                {"\u00A0"}
              </span>
            );
          }

          return (
            <span
              key={i}
              className={cn(
                "inline-block align-baseline transition-colors duration-150",
                isBit
                  ? "font-mono text-[0.55em] font-medium tracking-wide text-accent-green sm:text-[0.5em]"
                  : "font-display text-[1em] font-semibold tracking-tight text-text-primary"
              )}
            >
              {char}
            </span>
          );
        })}
      </span>
    </h1>
  );
}
