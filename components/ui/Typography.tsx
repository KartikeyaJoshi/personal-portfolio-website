import * as React from "react";
import { cn } from "@/lib/cn";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
}

export function SectionLabel({ className, ...props }: TypographyProps) {
  return (
    <span
      className={cn(
        "font-body text-[15px] font-semibold uppercase tracking-[0.22em] text-accent-green-text block select-none",
        className
      )}
      {...props}
    />
  );
}

export function PageTitle({ className, as: Component = "h1", ...props }: TypographyProps) {
  return (
    <Component
      className={cn(
        "font-heading text-[clamp(2rem,8vw,2.75rem)] md:text-[2.75rem] font-bold text-text-primary leading-tight mt-1.5 select-none break-words",
        className
      )}
      {...props}
    />
  );
}

export function SectionHeading({ className, as: Component = "h2", ...props }: TypographyProps) {
  return (
    <Component
      className={cn(
        "font-heading text-sub-heading md:text-heading font-bold text-text-primary leading-tight mt-1.5 select-none break-words",
        className
      )}
      {...props}
    />
  );
}

export function DescriptionText({ className, as: Component = "p", ...props }: TypographyProps) {
  return (
    <Component
      className={cn(
        "font-body text-sm md:text-base text-text-secondary leading-relaxed max-w-2xl mt-3 select-none",
        className
      )}
      {...props}
    />
  );
}
