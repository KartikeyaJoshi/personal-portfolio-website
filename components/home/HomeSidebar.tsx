"use client";

import { motion } from "framer-motion";
import { Handshake, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HomeSidebar() {
  const sidebarItems = [
    {
      icon: Target,
      title: "Share the requirement",
      subtitle: "Tell me the problem and who it's for",
    },
    {
      icon: TrendingUp,
      title: "I design & build",
      subtitle: "End-to-end product from idea to launch",
    },
    {
      icon: Handshake,
      title: "You get a working product",
      subtitle: "Reliable software ready for real users",
    },
  ];

  return (
    <div className="relative flex h-full min-w-0 flex-col justify-center select-none lg:py-2">
      <div className="space-y-2.5">
        <motion.span
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="block select-none font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-green-text"
        >
          OPEN TO BUILD
        </motion.span>
        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="select-none font-body text-sm leading-relaxed text-text-primary sm:text-[15px]"
        >
          Have a product idea or business need? I can help you{" "}
          <strong className="font-semibold text-accent-green">
            design and ship it
          </strong>
          {" "}— from web apps and SaaS platforms to APIs and internal tools that
          solve real operational problems.
        </motion.p>
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-4 flex flex-col"
      >
        <div className="w-full border-t border-border-custom/40" />
        {sidebarItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="group flex min-w-0 items-center gap-3 border-b border-border-custom/50 py-2.5 transition-all duration-300 select-none hover:pl-1"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[10px] bg-bg-primary text-accent-green shadow-sm transition-colors duration-300 group-hover:bg-accent-green group-hover:text-white">
                <Icon
                  className="h-4 w-4 transition-transform duration-300 group-hover:scale-105"
                  strokeWidth={1.8}
                />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="break-words font-body text-sm font-semibold leading-tight text-text-primary">
                  {item.title}
                </span>
                <span className="mt-0.5 break-words font-body text-xs font-normal text-text-muted">
                  {item.subtitle}
                </span>
              </div>
            </div>
          );
        })}
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-4 select-none"
      >
        <Button
          href="#contact"
          variant="secondary"
          size="sm"
          className="relative z-10 w-full justify-center select-none"
        >
          Get In Touch
        </Button>
      </motion.div>
    </div>
  );
}
