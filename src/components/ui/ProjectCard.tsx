import { ArrowRight, Code, ExternalLink } from "lucide-react";
import { formatPartialDate } from "@/lib/formatPartialDate";
import type { Project } from "@/types/content";
import { ArchedImage } from "./ArchedImage";
import { ButtonLink } from "./Button";
import { Card } from "./Card";
import { TagList } from "./Tag";

type ProjectCardProps = {
  project: Project;
  /** Heading level of the title: one below the section heading. */
  headingLevel?: 2 | 3;
};

export function ProjectCard({ project, headingLevel = 3 }: ProjectCardProps) {
  const Heading = `h${headingLevel}` as const;
  const { cover, title } = project;

  return (
    <Card as="article" interactive className="flex h-full flex-col">
      <ArchedImage
        src={cover.src}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        sizes="(min-width: 64rem) 34rem, 100vw"
        className="aspect-4/3"
      />
      <div className="mt-space-md flex flex-wrap justify-between gap-x-space-md gap-y-1 font-mono text-code-sm">
        <p className="text-accent">{project.category}</p>
        <p className="text-text-muted">
          <time dateTime={project.date}>{formatPartialDate(project.date)}</time>
        </p>
      </div>
      <Heading className="mt-space-xs text-headline-sm">{title}</Heading>
      <p className="mt-space-sm mb-space-md text-text-muted">
        {project.description}
      </p>
      <TagList label="Technologies" tags={project.technologies} />
      <div className="mt-auto flex flex-wrap gap-space-sm pt-space-lg">
        <ButtonLink href={`/projects/${project.slug}`}>
          <span>
            View case study<span className="sr-only">: {title}</span>
          </span>
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
        {project.repositoryUrl && (
          <ButtonLink href={project.repositoryUrl} variant="secondary">
            <Code aria-hidden="true" className="size-4" />
            <span>
              Source code<span className="sr-only">: {title}</span>
            </span>
          </ButtonLink>
        )}
        {project.demoUrl && (
          <ButtonLink href={project.demoUrl} variant="secondary">
            <ExternalLink aria-hidden="true" className="size-4" />
            <span>
              Live demo<span className="sr-only">: {title}</span>
            </span>
          </ButtonLink>
        )}
      </div>
    </Card>
  );
}
