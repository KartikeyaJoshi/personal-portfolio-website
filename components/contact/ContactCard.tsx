import * as React from "react";
import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

type IconComponent =
  | LucideIcon
  | React.ComponentType<{ className?: string; strokeWidth?: number }>;

export interface ContactCardProps {
  icon: IconComponent;
  title: string;
  detail: string;
  subDetail: string;
  href?: string;
}

export function ContactCard({
  icon: Icon,
  title,
  detail,
  subDetail,
  href,
}: ContactCardProps) {
  const content = (
    <div className="flex items-start sm:items-center gap-4 sm:gap-7 min-w-0">
      {/* Icon Container */}
      <div className="w-[58px] h-[58px] rounded-[14px] bg-bg-secondary border border-border-custom/35 text-accent-green flex items-center justify-center flex-shrink-0 select-none">
        <Icon className="w-6 h-6" strokeWidth={1.8} />
      </div>

      {/* Info Stack */}
      <div className="flex flex-col gap-1 min-w-0">
        <h4 className="font-body text-base font-semibold text-text-primary select-none">
          {title}
        </h4>
        <p className="font-body font-normal text-sm md:text-[15px] text-text-primary leading-tight break-words">
          {detail}
        </p>
        <p className="font-body text-xs md:text-sm text-text-primary leading-normal break-words">
          {subDetail}
        </p>
      </div>
    </div>
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");
    return (
      <a
        href={href}
        target={isExternal && !href.startsWith("mailto:") ? "_blank" : undefined}
        rel={isExternal && !href.startsWith("mailto:") ? "noopener noreferrer" : undefined}
        className="block transition-all duration-300 hover:-translate-y-[2px]"
      >
        <Card className="p-4 hover:bg-bg-hover hover:border-border-custom/60 duration-300">
          {content}
        </Card>
      </a>
    );
  }

  return (
    <Card className="p-4">
      {content}
    </Card>
  );
}
