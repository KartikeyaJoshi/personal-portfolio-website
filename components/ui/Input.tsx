import * as React from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", label, id, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-2.5">
        {label && (
          <label
            htmlFor={id}
            className="font-body text-sm font-semibold text-text-primary select-none"
          >
            {label}
          </label>
        )}
        <input
          type={type}
          id={id}
          className={cn(
            "w-full h-12 px-4 rounded-input bg-bg-card border border-border-custom/65 text-text-primary text-base font-body transition-all duration-300 placeholder:text-text-muted focus:outline-none focus:border-accent-green/70 focus:ring-4 focus:ring-accent-green/5 hover:border-border-custom/80 disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
Input.displayName = "Input";
