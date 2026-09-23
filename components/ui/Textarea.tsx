import * as React from "react";
import { cn } from "@/lib/cn";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, id, rows = 5, ...props }, ref) => {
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
        <textarea
          id={id}
          rows={rows}
          className={cn(
            "w-full p-4 rounded-input bg-bg-card border border-border-custom/65 text-text-primary text-base font-body transition-all duration-300 placeholder:text-text-muted focus:outline-none focus:border-accent-green/70 focus:ring-4 focus:ring-accent-green/5 hover:border-border-custom/80 disabled:cursor-not-allowed disabled:opacity-50 resize-y min-h-[150px]",
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
