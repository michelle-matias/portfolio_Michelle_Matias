"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { projectsPageText } from "@/content/pages/projects";
import {
  filterProjects,
  getFilterOptions,
  type ProjectFilters,
} from "@/lib/filterProjects";
import { localize, type Locale } from "@/lib/i18n";
import type { Project } from "@/types/content";
import { FilterButtons } from "./FilterButtons";
import { ProjectList } from "./ProjectList";

type ProjectBrowserProps = { locale: Locale; projects: Project[] };

/** The project list with filters. The address holds them, to be shareable. */
export function ProjectBrowser({ locale, projects }: ProjectBrowserProps) {
  const searchParams = useSearchParams();
  const searchId = useId();
  const searchRef = useRef<HTMLInputElement>(null);

  const text = localize(projectsPageText, locale);
  const filters: ProjectFilters = {
    search: searchParams.get("search") ?? "",
    category: searchParams.get("category") ?? "",
    technology: searchParams.get("technology") ?? "",
  };
  const options = getFilterOptions(projects, locale);
  const results = filterProjects(projects, filters, locale);
  const isFiltered = Object.values(filters).some(Boolean);

  // The address follows the visitor's typing with a small delay. Writing it
  // back while they type would lose letters.
  useEffect(() => {
    const input = searchRef.current;
    if (input && input !== document.activeElement) input.value = filters.search;
  }, [filters.search]);

  function updateFilters(changes: Partial<ProjectFilters>) {
    // `searchParams` can be one step behind after quick changes.
    const params = new URLSearchParams(window.location.search);
    for (const [name, value] of Object.entries(changes)) {
      if (value) params.set(name, value);
      else params.delete(name);
    }
    // Next.js keeps `useSearchParams` in step with this.
    const query = params.size > 0 ? `?${params}` : "";
    window.history.replaceState(null, "", window.location.pathname + query);
  }

  function clearFilters() {
    updateFilters({ search: "", category: "", technology: "" });
    if (!searchRef.current) return;
    searchRef.current.value = "";
    // The button that was pressed disappears.
    searchRef.current.focus();
  }

  return (
    <div className="space-y-space-lg">
      <search className="block space-y-space-md rounded-lg border bg-surface-soft p-space-md md:p-space-lg">
        <div className="max-w-prose">
          <label
            htmlFor={searchId}
            className="mb-space-xs block font-mono text-code-lg text-accent"
          >
            {text.searchLabel}
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-accent"
            />
            <input
              ref={searchRef}
              id={searchId}
              type="search"
              defaultValue={filters.search}
              onChange={(event) =>
                updateFilters({ search: event.target.value })
              }
              placeholder={text.searchHint}
              className="w-full rounded-full border border-border-control bg-surface py-3 pr-4 pl-11 text-body-lg placeholder:text-text-muted"
            />
          </div>
        </div>
        {options.categories.length > 1 && (
          <FilterButtons
            label={text.categoryLabel}
            allLabel={text.allCategories}
            options={options.categories}
            selected={filters.category}
            onSelect={(category) => updateFilters({ category })}
          />
        )}
        {options.technologies.length > 1 && (
          <FilterButtons
            label={text.technologyLabel}
            allLabel={text.allTechnologies}
            options={options.technologies}
            selected={filters.technology}
            onSelect={(technology) => updateFilters({ technology })}
          />
        )}
      </search>

      <div className="flex min-h-12 flex-wrap items-center justify-between gap-space-sm">
        <p role="status" className="font-mono text-code-lg text-text-muted">
          {text.results
            .replace("{count}", String(results.length))
            .replace("{total}", String(projects.length))}
        </p>
        {isFiltered && (
          <Button variant="secondary" onClick={clearFilters}>
            {text.clearFilters}
          </Button>
        )}
      </div>

      {results.length > 0 ? (
        <ProjectList
          locale={locale}
          label={text.listLabel}
          projects={results}
        />
      ) : (
        <p className="text-body-lg">{text.noResults}</p>
      )}
    </div>
  );
}
