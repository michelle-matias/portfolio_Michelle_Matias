import { ExternalLink } from "lucide-react";
import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectsPageText } from "@/content/pages/projects";
import { profile } from "@/content/profile";
import { projects as siteProjects } from "@/content/projects";
import { localize, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import type { Project } from "@/types/content";
import { ProjectBrowser } from "./ProjectBrowser";
import { ProjectList } from "./ProjectList";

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
  const sortedProjects = getProjects(projects);
  // Also part of the prerendered page, before the address can be read.
  const list = (
    <ProjectList
      locale={locale}
      label={text.listLabel}
      projects={sortedProjects}
    />
  );

  return (
    <div className="page-container space-y-space-xl page-section">
      <SectionHeading
        level={1}
        label={text.label}
        title={title}
        description={text.introduction}
      />
      {sortedProjects.length > 0 ? (
        <Suspense fallback={list}>
          {/* One project needs no filters. */}
          {sortedProjects.length > 1 ? (
            <ProjectBrowser locale={locale} projects={sortedProjects} />
          ) : (
            list
          )}
        </Suspense>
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
