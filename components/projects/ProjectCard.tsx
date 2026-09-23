import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

export interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  projectUrl?: string;
  githubUrl?: string;
  note?: string;
}

export function ProjectCard({
  title,
  description,
  image,
  tags,
  projectUrl,
  githubUrl,
  note,
}: ProjectCardProps) {
  const hasLinks = Boolean(projectUrl || githubUrl);

  return (
    <Card className="flex h-full flex-col p-3.5 md:p-4 hover:-translate-y-1.5 hover:shadow-soft duration-300 min-w-0">
      <div className="relative aspect-[1.72/1] w-full rounded-[18px] overflow-hidden border border-border-custom/25 mb-4 bg-bg-secondary select-none">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-[1.025]"
          priority={false}
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 px-1.5 pb-1 min-w-0">
        <h3 className="font-body text-[20px] sm:text-[22px] font-semibold text-text-primary min-w-0">
          {projectUrl ? (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full min-w-0 items-center gap-1.5 transition-colors duration-200 hover:text-accent-green-text"
            >
              <span className="min-w-0 break-words">{title}</span>
              <ArrowUpRight
                className="h-4 w-4 flex-shrink-0 text-text-muted"
                strokeWidth={1.8}
              />
            </a>
          ) : (
            <span className="break-words">{title}</span>
          )}
        </h3>

        <p className="text-sm leading-[1.5] text-text-primary md:text-[16px]">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      {(hasLinks || note) && (
        <div
          className={cn(
            "mt-5 flex flex-col gap-2.5 px-1.5 pb-1",
            hasLinks && "select-none"
          )}
        >
          {hasLinks && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {projectUrl && (
                <a
                  href={projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-text-primary transition-colors duration-200 hover:text-accent-green-text"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-secondary transition-colors duration-200 hover:text-accent-green-text"
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>Code</span>
                </a>
              )}
            </div>
          )}

          {note && (
            <p className="font-body text-xs leading-relaxed text-text-muted md:text-[13px]">
              {note}
            </p>
          )}
        </div>
      )}
    </Card>
  );
}
