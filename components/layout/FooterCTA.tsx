import * as React from "react";
import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface FooterCTAProps {
  icon: LucideIcon;
  title: string;
  description: string;
  buttonText?: string;
  buttonHref?: string;
  buttonIcon?: LucideIcon;
  buttonIsExternal?: boolean;
  rightElement?: React.ReactNode;
  className?: string;
}

export function FooterCTA({
  icon: Icon,
  title,
  description,
  buttonText,
  buttonHref,
  buttonIcon,
  buttonIsExternal = false,
  rightElement,
  className,
}: FooterCTAProps) {
  return (
    <div
      className={cn(
        "w-full rounded-card bg-bg-secondary/70 border border-border-custom/45 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-cards min-w-0",
        className
      )}
    >
      {/* Left: Icon + Text Stack */}
      <div className="flex items-start md:items-center gap-4 sm:gap-5 min-w-0">
        <div className="w-14 h-14 rounded-full bg-accent-green text-white flex items-center justify-center flex-shrink-0 shadow-soft select-none">
          <Icon className="w-6.5 h-6.5" strokeWidth={1.8} />
        </div>
        <div className="flex flex-col gap-1 min-w-0">
          <h3 className="font-body text-lg md:text-[20px] font-semibold text-text-primary leading-tight">
            {title}
          </h3>
          <p className="text-text-secondary text-sm md:text-base font-normal leading-relaxed break-words">
            {description}
          </p>
        </div>
      </div>

      {/* Right: CTA Button or Custom Element */}
      <div className="flex-shrink-0 flex items-center w-full md:w-auto min-w-0">
        {rightElement ? (
          rightElement
        ) : (
          buttonText &&
          buttonHref && (
            <Button
              href={buttonHref}
              external={buttonIsExternal}
              rightIcon={buttonIcon}
              variant="primary"
              className="w-full md:w-auto"
            >
              {buttonText}
            </Button>
          )
        )}
      </div>
    </div>
  );
}
