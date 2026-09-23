import * as React from "react";
import { cn } from "@/lib/cn";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
}

/** Equal horizontal gutters on all breakpoints — never flush to the edge. */
export function Container({
  children,
  className,
  as: Component = "div",
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[1280px] px-5 sm:px-6 md:px-8 lg:px-10",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
