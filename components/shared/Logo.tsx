"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import { scrollToSectionId } from "@/components/layout/ContinuousScroll";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="#home"
      onClick={(e) => {
        e.preventDefault();
        scrollToSectionId("home", "smooth");
      }}
      className={cn(
        "font-heading text-[28px] leading-none font-semibold text-accent-green transition-colors duration-300 hover:text-accent-green-hover select-none sm:text-[32px] md:text-[36px]",
        className
      )}
    >
      KJ
    </Link>
  );
}
