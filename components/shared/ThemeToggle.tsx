"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/cn";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Avoid hydration mismatch by waiting for mount
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bg-secondary flex items-center justify-center select-none">
        <div className="w-5 h-5" />
      </div>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bg-secondary flex items-center justify-center text-text-primary hover:bg-bg-hover transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-green/20 select-none cursor-pointer"
      )}
      aria-label="Toggle color theme"
    >
      {isDark ? (
        <Moon className="w-5 h-5" strokeWidth={1.8} />
      ) : (
        <Sun className="w-5 h-5" strokeWidth={1.8} />
      )}
    </button>
  );
}
