import { Linkedin } from "lucide-react";
import { cn } from "@/lib/cn";

interface LinkedInButtonProps {
  href?: string;
  className?: string;
}

export function LinkedInButton({
  href = "https://www.linkedin.com/in/kartikeyajoshii",
  className,
}: LinkedInButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 h-10 w-10 sm:h-11 sm:w-auto sm:px-5 rounded-full bg-accent-green text-white font-body font-medium text-sm hover:bg-accent-green-hover hover:-translate-y-[1px] sm:hover:-translate-y-[2px] hover:shadow-soft active:translate-y-0 transition-all duration-300 select-none cursor-pointer",
        className
      )}
    >
      <Linkedin className="w-5 h-5" strokeWidth={1.8} />
      <span className="hidden sm:inline">LinkedIn</span>
    </a>
  );
}
