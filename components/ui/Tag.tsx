import * as React from "react";
import { cn } from "@/lib/cn";

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent";
}

export function Tag({ children, className, variant = "default", ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center max-w-full font-body font-medium text-[14px] leading-none rounded-full px-3 py-1.5 select-none break-words",
        variant === "default"
          ? "bg-bg-secondary text-text-secondary border border-border-custom/30"
          : "bg-accent-green-light text-accent-green-text border border-accent-green/10",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
