import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Locale } from "@/lib/i18n";
import { joinClasses } from "@/lib/joinClasses";
import type { Project } from "@/types/content";

/** Fits the columns to the number of projects, so that no row looks empty. */
function getColumnClasses(count: number) {
  if (count === 1) return "max-w-prose";
  if (count === 2 || count === 4) return "md:grid-cols-2";
  return "md:grid-cols-2 lg:grid-cols-3";
}

type ProjectListProps = { locale: Locale; label: string; projects: Project[] };

export function ProjectList({ locale, label, projects }: ProjectListProps) {
  return (
    <ul
      aria-label={label}
      className={joinClasses(
        "grid grid-cols-1 gap-gutter",
        getColumnClasses(projects.length),
      )}
    >
      {projects.map((project) => (
        <li key={project.slug} className="reveal">
          <ProjectCard locale={locale} project={project} headingLevel={2} />
        </li>
      ))}
    </ul>
  );
}
