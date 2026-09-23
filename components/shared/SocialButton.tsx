import * as React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SocialButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  icon: LucideIcon;
  href: string;
}

export function SocialButton({ icon: Icon, href, className, ...props }: SocialButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "w-11 h-11 rounded-full bg-bg-secondary text-text-primary hover:bg-bg-hover flex items-center justify-center transition-all duration-300 hover:-translate-y-[2px] hover:shadow-soft active:translate-y-0 select-none cursor-pointer",
        className
      )}
      {...props}
    >
      <Icon className="w-5.5 h-5.5" strokeWidth={1.8} />
    </a>
  );
}
