import { projects as allProjects } from "@/content/projects";
import type { Project } from "@/types/content";

/*
 * The list defaults to the published projects. Tests pass their own.
 */

/** Newest first. Partial dates sort correctly as text: "2025" < "2025-10". */
export function getProjects(projects: Project[] = allProjects) {
  return projects.toSorted((a, b) => b.date.localeCompare(a.date));
}

export function getProjectBySlug(
  slug: string,
  projects: Project[] = allProjects,
) {
  return projects.find((project) => project.slug === slug);
}

/** The projects before and after one, in the order of the Projects page. */
export function getNeighbouringProjects(
  slug: string,
  projects: Project[] = allProjects,
) {
  const sorted = getProjects(projects);
  const index = sorted.findIndex((project) => project.slug === slug);

  return {
    previous: index > 0 ? sorted[index - 1] : undefined,
    next: index >= 0 ? sorted[index + 1] : undefined,
  };
}

/** The newest projects marked as featured. */
export function getFeaturedProjects(
  limit = 2,
  projects: Project[] = allProjects,
) {
  return getProjects(projects)
    .filter((project) => project.featured)
    .slice(0, limit);
}

/** The projects that use a technology, newest first. */
export function getProjectsUsing(
  technology: string,
  projects: Project[] = allProjects,
) {
  return getProjects(projects).filter((project) =>
    project.technologies.includes(technology),
  );
}
