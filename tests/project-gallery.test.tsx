import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectGallery } from "@/components/pages/ProjectGallery";
import { createProject } from "./fixtures/project";

const samples = [
  createProject({ slug: "old", title: "Old project", date: "2024" }),
  createProject({ slug: "new", title: "New project", date: "2026" }),
];

describe("ProjectGallery", () => {
  it("shows every project once, newest first", () => {
    render(<ProjectGallery locale="en" title="Projects" projects={samples} />);
    const list = screen.getByRole("list", { name: "Projects" });
    expect(
      within(list)
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual(["New project", "Old project"]);
  });

  it("explains why there are no projects and links to GitHub", () => {
    render(<ProjectGallery locale="pt" title="Projetos" projects={[]} />);
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Visitar o meu GitHub" }),
    ).toHaveAttribute("href", expect.stringContaining("https://github.com/"));
  });
});
