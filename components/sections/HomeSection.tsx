"use client";

import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { HomeHero } from "@/components/home/HomeHero";
import { HomePortrait } from "@/components/home/HomePortrait";
import { HomeSidebar } from "@/components/home/HomeSidebar";
import { HomeActions } from "@/components/home/HomeActions";

export function HomeSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-full w-full flex-col justify-center overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        <Image
          src="/images/Mountains_BG.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom opacity-[0.10] dark:opacity-[0.28]"
        />
      </div>

      <Container className="relative z-10 flex min-h-0 flex-1 flex-col py-4 md:py-5 lg:py-3">
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <div className="order-1 flex min-w-0 flex-col justify-center lg:order-none lg:col-span-4">
            <HomeHero />
          </div>
          <div className="order-2 flex min-h-0 min-w-0 items-end justify-center lg:order-none lg:col-span-4">
            <HomePortrait />
          </div>
          <div className="order-3 relative z-10 min-w-0 border-t border-border-custom/30 pt-5 lg:order-none lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <HomeSidebar />
          </div>
          <div className="order-4 pb-2 pt-1 lg:hidden">
            <HomeActions />
          </div>
        </div>
      </Container>
    </section>
  );
}
