"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function HomeActions({ className }: { className?: string }) {
  return (
    <div className={cn("w-full min-w-0 max-w-full", className)}>
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
      >
        <Button
          href="#projects"
          variant="primary"
          size="sm"
          rightIcon={ArrowUpRight}
          className="relative z-10 w-full select-none sm:w-auto"
        >
          View My Work
        </Button>
        <Button
          href="#contact"
          variant="secondary"
          size="sm"
          leftIcon={FileText}
          className="relative z-10 w-full select-none sm:w-auto"
        >
          Request Resume
        </Button>
      </motion.div>
    </div>
  );
}
