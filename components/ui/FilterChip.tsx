import * as React from "react";
import { cn } from "@/lib/cn";

interface FilterChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function FilterChip({ children, active, className, ...props }: FilterChipProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center flex-shrink-0 whitespace-nowrap px-5 py-2 h-10 rounded-full text-sm font-body font-medium select-none cursor-pointer transition-all duration-300 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-accent-green/20",
        active
          ? "bg-accent-green text-white shadow-soft"
          : "bg-transparent border border-transparent text-text-primary hover:text-accent-green hover:bg-bg-hover hover:-translate-y-[2px] hover:shadow-soft",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
