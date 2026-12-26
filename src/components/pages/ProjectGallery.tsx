import { ExternalLink } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectsPageText } from "@/content/pages/projects";
import { profile } from "@/content/profile";
import { projects as siteProjects } from "@/content/projects";
import { localize, type Locale } from "@/lib/i18n";
import { joinClasses } from "@/lib/joinClasses";
import { getProjects } from "@/lib/projects";
import type { Project } from "@/types/content";

/** Fits the columns to the number of projects, so that no row looks empty. */
function getColumnClasses(count: number) {
  if (count === 1) return "max-w-prose";
  if (count === 2 || count === 4) return "md:grid-cols-2";
  return "md:grid-cols-2 lg:grid-cols-3";
}

type ProjectGalleryProps = {
  locale: Locale;
  title: string;
  projects?: Project[];
};

export function ProjectGallery({
  locale,
  title,
  projects = siteProjects,
}: ProjectGalleryProps) {
  const text = localize(projectsPageText, locale);
  const { github } = profile.links;

  return (
    <div className="page-container space-y-space-xl page-section">
      <SectionHeading
        level={1}
        label={text.label}
        title={title}
        description={text.introduction}
      />
      {projects.length > 0 ? (
        <ul
          aria-label={text.listLabel}
          className={joinClasses(
            "grid gap-gutter",
            getColumnClasses(projects.length),
          )}
        >
          {getProjects(projects).map((project) => (
            <li key={project.slug}>
              <ProjectCard locale={locale} project={project} headingLevel={2} />
            </li>
          ))}
        </ul>
      ) : (
        <section
          aria-labelledby="no-projects"
          className="rounded-lg border bg-panel p-space-lg lg:p-space-xl"
        >
          <SectionHeading
            id="no-projects"
            title={text.emptyTitle}
            description={github && text.emptyDescription}
          />
          {github && (
            <ButtonLink href={github} className="mt-space-lg">
              {text.emptyLink}
              <ExternalLink aria-hidden="true" className="size-4" />
            </ButtonLink>
          )}
        </section>
      )}
    </div>
  );
}
