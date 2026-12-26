import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/content/projects";
import { formatPartialDate } from "@/lib/formatPartialDate";
import {
  getFeaturedProjects,
  getProjectBySlug,
  getProjects,
} from "@/lib/projects";
import { createProject } from "./fixtures/project";

const samples = [
  createProject({ slug: "old", date: "2023", featured: true }),
  createProject({ slug: "new", date: "2025-10" }),
  createProject({ slug: "middle", date: "2025-02", featured: true }),
  createProject({ slug: "oldest", date: "2022", featured: true }),
];

const slugs = (list: { slug: string }[]) => list.map(({ slug }) => slug);

describe("project helpers", () => {
  it("lists the newest projects first without changing the content", () => {
    expect(slugs(getProjects(samples))).toEqual([
      "new",
      "middle",
      "old",
      "oldest",
    ]);
    expect(samples[0].slug).toBe("old");
  });

  it("finds a project by slug", () => {
    expect(getProjectBySlug("middle", samples)?.slug).toBe("middle");
    expect(getProjectBySlug("unknown", samples)).toBeUndefined();
  });

  it("limits the featured projects to the newest ones", () => {
    expect(slugs(getFeaturedProjects(2, samples))).toEqual(["middle", "old"]);
  });
});

describe("published projects", () => {
  it("have unique slugs that are safe in an address", () => {
    const published = slugs(projects);
    expect(new Set(published).size).toBe(published.length);
    for (const slug of published) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });
});

describe("formatPartialDate", () => {
  it("shows the month only when it is known", () => {
    expect(formatPartialDate("2025", "en")).toBe("2025");
    expect(formatPartialDate("2025-01", "en")).toBe("Jan 2025");
    expect(formatPartialDate("2025-01", "pt")).toBe("01/2025");
  });
});

describe("ProjectCard", () => {
  it("shows the project and links to its case study", () => {
    render(<ProjectCard locale="en" project={createProject()} />);

    expect(
      screen.getByRole("heading", { level: 3, name: "Sample project" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Sample cover" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "View case study: Sample project" }),
    ).toHaveAttribute("href", "/en/projects/sample");
  });

  it("shows the project in Portuguese", () => {
    render(<ProjectCard locale="pt" project={createProject()} />);

    expect(screen.getByText("Descrição de exemplo.")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Ver estudo de caso: Sample project" }),
    ).toHaveAttribute("href", "/pt/projects/sample");
  });

  it("shows repository and demo links only when they exist", () => {
    const { rerender } = render(
      <ProjectCard locale="en" project={createProject()} />,
    );
    expect(screen.getAllByRole("link")).toHaveLength(1);

    rerender(
      <ProjectCard
        locale="en"
        project={createProject({
          repositoryUrl: "https://example.com/code",
          demoUrl: "https://example.com/demo",
        })}
      />,
    );
    expect(
      screen.getByRole("link", { name: "Source code: Sample project" }),
    ).toHaveAttribute("href", "https://example.com/code");
    expect(
      screen.getByRole("link", { name: "Live demo: Sample project" }),
    ).toHaveAttribute("href", "https://example.com/demo");
  });
});
