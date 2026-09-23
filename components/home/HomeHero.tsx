"use client";

import { motion } from "framer-motion";
import { HomeActions } from "@/components/home/HomeActions";
import { DecryptName } from "@/components/home/DecryptName";

export function HomeHero() {
  return (
    <div className="flex w-full min-w-0 max-w-full flex-col justify-center lg:max-w-none">
      <motion.span
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-2 select-none font-body text-[11px] font-semibold uppercase tracking-widest text-accent-green-text sm:text-xs"
      >
        {"HEY, I'M"}
      </motion.span>

      <DecryptName text="Kartikeya Joshi" />

      <motion.h2
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="mt-3 select-none break-words font-body text-lg font-semibold leading-snug text-accent-green sm:text-xl lg:text-[1.35rem] xl:text-[1.5rem]"
      >
        Full-Stack SaaS Developer shipping production products.
      </motion.h2>

      <motion.p
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        className="mt-3 max-w-md select-none font-body text-sm leading-relaxed text-text-secondary sm:text-[15px] lg:text-base"
      >
        I build multi-tenant web apps, APIs, and cloud platforms end to end — with practical AI features when they add real product value.
      </motion.p>

      <HomeActions className="mt-5 hidden lg:mt-6 lg:block" />
    </div>
  );
}
