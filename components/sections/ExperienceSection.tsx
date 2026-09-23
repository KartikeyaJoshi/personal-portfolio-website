"use client";

import { Container } from "@/components/layout/Container";
import { SectionLabel, PageTitle, DescriptionText } from "@/components/ui/Typography";
import { TimelineCard } from "@/components/experience/TimelineCard";
import { Tag } from "@/components/ui/Tag";
import { experienceData } from "@/data/experience";
import { skillsData } from "@/data/skills";
import { motion } from "framer-motion";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="flex min-h-full w-full flex-col justify-center select-none py-8 md:py-10"
    >
      <Container className="max-w-[1412px] space-y-8 md:space-y-10">
        <div className="min-w-0">
          <SectionLabel>MY JOURNEY</SectionLabel>
          <PageTitle>Experience</PageTitle>
          <DescriptionText className="max-w-none">
            Internships and growth across full-stack SaaS, enterprise software, and
            cloud platforms — with applied AI where it helps the product.
          </DescriptionText>
        </div>

        <motion.div
          initial={false}
          className="min-w-0"
        >
          {experienceData.map((item, index) => (
            <TimelineCard
              key={item.id}
              icon={item.icon}
              title={item.role}
              subtitle={item.company}
              date={item.date}
              location={item.location}
              description={item.description}
              tags={item.tags}
              isLast={index === experienceData.length - 1}
            />
          ))}
        </motion.div>

        <div className="rounded-card border border-accent-green/15 bg-bg-secondary p-5 shadow-soft sm:p-6 md:p-7">
          <div className="mb-4 flex flex-col gap-1 sm:mb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <span className="font-body text-xs font-semibold uppercase tracking-widest text-accent-green-text">
              Technical Skills
            </span>
            <span className="font-body text-xs text-text-muted sm:text-right">
              Tools I use to ship production SaaS
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {skillsData.map((skill) => (
              <Tag
                key={skill.name}
                className="inline-flex items-center gap-2 border-border-custom/40 bg-bg-card px-3.5 py-2 shadow-sm"
              >
                <span className="flex h-4 w-4 items-center justify-center [&>svg]:h-4 [&>svg]:w-4">
                  {skill.icon}
                </span>
                {skill.name}
              </Tag>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
