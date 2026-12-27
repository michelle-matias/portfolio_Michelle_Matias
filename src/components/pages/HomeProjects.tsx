import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeProjectsText } from "@/content/pages/homeProjects";
import { projects as siteProjects } from "@/content/projects";
import { addLocale, localize, type Locale } from "@/lib/i18n";
import { joinClasses } from "@/lib/joinClasses";
import { getFeaturedProjects } from "@/lib/projects";
import type { Project } from "@/types/content";

type HomeProjectsProps = { locale: Locale; projects?: Project[] };

/** Hidden until a published project is marked as featured. */
export function HomeProjects({
  locale,
  projects = siteProjects,
}: HomeProjectsProps) {
  const text = localize(homeProjectsText, locale);
  const featuredProjects = getFeaturedProjects(2, projects);
  if (featuredProjects.length === 0) return null;

  return (
    <section
      aria-labelledby="featured-projects"
      className="page-container pt-(--section-padding)"
    >
      <div className="flex flex-wrap items-end justify-between gap-space-md">
        <SectionHeading
          id="featured-projects"
          label={text.label}
          title={text.title}
          description={text.description}
        />
        <ButtonLink href={addLocale("/projects", locale)} variant="secondary">
          {text.link}
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </div>
      <ul
        className={joinClasses(
          "mt-space-xl grid grid-cols-1 gap-gutter",
          featuredProjects.length === 1 ? "max-w-prose" : "md:grid-cols-2",
        )}
      >
        {featuredProjects.map((project) => (
          <li key={project.slug} className="reveal">
            <ProjectCard locale={locale} project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
