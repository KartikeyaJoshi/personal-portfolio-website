"use client";

import * as React from "react";
import { Folder, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionLabel, PageTitle, DescriptionText } from "@/components/ui/Typography";
import { FilterChip } from "@/components/ui/FilterChip";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FooterCTA } from "@/components/layout/FooterCTA";
import { projectsData } from "@/data/projects";
import { motion, AnimatePresence } from "framer-motion";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = React.useState<
    "all" | "full-stack" | "ai-ml" | "cloud"
  >("all");

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === "all") return true;
    return project.category === activeFilter;
  });

  return (
    <section id="projects" className="flex min-h-full w-full flex-col justify-center select-none py-6 md:py-8">
      <Container className="space-y-5 overflow-hidden">
        
        {/* Header */}
        <div className="min-w-0">
          <SectionLabel>My Work</SectionLabel>
          <PageTitle>Projects</PageTitle>
          <DescriptionText className="max-w-none lg:whitespace-nowrap">
            {
              "Selected work across multi-tenant cloud backup SaaS, full-stack web products, and applied AI features inside real workflows."
            }
          </DescriptionText>
        </div>

        {/* Filter chips — centered below heading, above cards */}
        <div className="flex flex-wrap items-center justify-center gap-3 select-none">
          <FilterChip active={activeFilter === "all"} onClick={() => setActiveFilter("all")}>
            All Projects
          </FilterChip>
          <FilterChip
            active={activeFilter === "full-stack"}
            onClick={() => setActiveFilter("full-stack")}
          >
            Full Stack
          </FilterChip>
          <FilterChip active={activeFilter === "ai-ml"} onClick={() => setActiveFilter("ai-ml")}>
            AI/ML
          </FilterChip>
          <FilterChip active={activeFilter === "cloud"} onClick={() => setActiveFilter("cloud")}>
            Cloud
          </FilterChip>
        </div>

        {/* Project Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-grid-gap pt-1"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={false}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  image={project.image}
                  tags={project.tags}
                  projectUrl={project.projectUrl}
                  githubUrl={project.githubUrl}
                  note={project.note}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Footer wide CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="pt-2"
        >
          <FooterCTA
            icon={Folder}
            title="More to explore"
            description="I'm always building and experimenting with new ideas."
            buttonText="See All on GitHub"
            buttonHref="https://www.github.com/kartikeyajoshi"
            buttonIcon={ArrowUpRight}
            buttonIsExternal={true}
          />
        </motion.div>

      </Container>
    </section>
  );
}
