import * as React from "react";
import { LucideIcon } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

export interface TimelineCardProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  description: string;
  tags: string[];
  className?: string;
  isLast?: boolean;
}

export function TimelineCard({
  icon: Icon,
  title,
  subtitle,
  date,
  description,
  tags,
  className,
  isLast = false,
}: TimelineCardProps) {
  return (
    <article
      className={cn(
        "relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 sm:gap-x-6",
        className
      )}
    >
      {/* Timeline rail */}
      <div className="relative flex w-10 flex-col items-center sm:w-11">
        <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-custom/50 bg-bg-card text-accent-green shadow-sm sm:h-11 sm:w-11">
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </div>
        {!isLast && (
          <div className="absolute top-10 bottom-0 w-px bg-border-custom/45 sm:top-11" />
        )}
      </div>

      {/* Content */}
      <div className={cn("min-w-0 pb-8 sm:pb-10", isLast && "pb-0 sm:pb-0")}>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <h3 className="font-body text-base font-semibold leading-snug text-text-primary sm:text-lg">
              {title}
            </h3>
            <p className="mt-0.5 font-body text-sm font-medium text-accent-green-text">
              {subtitle}
            </p>
          </div>
          <time className="shrink-0 font-body text-xs font-medium tracking-wide text-text-muted sm:text-sm">
            {date}
          </time>
        </div>

        <p className="mt-3 font-body text-sm leading-relaxed text-text-primary/90 sm:text-[15px]">
          {description}
        </p>

        {tags.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Tag key={tag} className="px-2.5 py-1 text-xs">
                {tag}
              </Tag>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
