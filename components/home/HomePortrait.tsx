"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function HomePortrait() {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      className="relative mx-auto flex h-[min(42vh,360px)] w-full max-w-[280px] items-end justify-center bg-transparent select-none sm:h-[min(48vh,420px)] sm:max-w-[320px] lg:h-full lg:max-h-[calc(100dvh-120px)] lg:max-w-[380px]"
    >
      <Image
        src="/images/kartikeya-avatar.png"
        alt="Kartikeya Joshi Portrait"
        fill
        sizes="(max-width: 1024px) 320px, 380px"
        priority
        unoptimized
        className="object-contain object-bottom transition-transform duration-500 hover:scale-[1.01]"
      />
    </motion.div>
  );
}
