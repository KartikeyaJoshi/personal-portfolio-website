"use client";

import { HomeSection } from "@/components/sections/HomeSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ContinuousScroll } from "@/components/layout/ContinuousScroll";
import { PageSwipeNav } from "@/components/layout/PageSwipeNav";
import { Analytics } from "@vercel/analytics/next";

export default function Home() {
  return (
    <>
    <ContinuousScroll footer={<PageSwipeNav />}>
      <HomeSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </ContinuousScroll>
    <Analytics />
    </>
  );
}
