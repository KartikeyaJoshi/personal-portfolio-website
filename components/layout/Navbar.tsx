"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { LinkedInButton } from "@/components/shared/LinkedInButton";
import { navigationItems } from "@/data/navigation";
import { Container } from "./Container";
import { cn } from "@/lib/cn";
import {
  scrollToSectionId,
  useActiveSection,
} from "@/components/layout/ContinuousScroll";

export function Navbar() {
  const activeId = useActiveSection();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    scrollToSectionId(id, "smooth");
    setIsMobileMenuOpen(false);
  };

  React.useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className="relative z-50 w-full shrink-0 select-none pt-[max(0.75rem,env(safe-area-inset-top))] pb-2 sm:py-3 md:py-3.5">
      <Container className="flex h-12 items-center justify-between sm:h-14 md:h-[58px]">
        <div className="flex min-w-0 flex-1 items-center justify-start">
          <Logo />
        </div>

        <nav className="relative hidden h-14 w-full max-w-[600px] items-center justify-center rounded-nav border border-border-custom/35 bg-bg-card/85 px-4 shadow-soft backdrop-blur-lg md:flex lg:px-6">
          <ul className="flex w-full items-center justify-between gap-1">
            {navigationItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative flex items-center justify-center">
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={cn(
                      "relative z-10 select-none rounded-full px-3.5 py-1.5 text-base font-medium transition-colors duration-300",
                      isActive
                        ? "font-semibold text-accent-green"
                        : "text-text-primary hover:text-accent-green"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-chip"
                        className="absolute inset-0 -z-10 rounded-full bg-accent-green-light"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4">
          <ThemeToggle />
          <LinkedInButton />
          <button
            type="button"
            aria-label={
              isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-controls="mobile-navigation"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="flex h-10 w-10 cursor-pointer select-none items-center justify-center rounded-full bg-bg-secondary text-text-primary transition-all duration-300 hover:-translate-y-[1px] hover:bg-bg-hover hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-accent-green/20 active:translate-y-0 sm:h-11 sm:w-11 md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5.5 w-5.5" strokeWidth={1.8} />
            ) : (
              <Menu className="h-5.5 w-5.5" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="fixed left-4 right-4 top-[80px] z-50 rounded-card border border-border-custom/60 bg-bg-card/95 p-3 shadow-soft backdrop-blur-lg md:hidden"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <ul className="flex flex-col gap-1">
                {navigationItems.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.id)}
                        className={cn(
                          "relative flex min-h-12 select-none items-center rounded-[14px] px-4 py-3 text-sm font-medium transition-colors duration-300",
                          isActive
                            ? "bg-accent-green-light font-semibold text-accent-green"
                            : "text-text-primary hover:bg-bg-hover hover:text-accent-green"
                        )}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
