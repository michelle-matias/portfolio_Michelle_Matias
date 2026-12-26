import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomeProjects } from "@/components/pages/HomeProjects";
import { createProject } from "./fixtures/project";

const featured = (title: string, date: `${number}`) =>
  createProject({ slug: title.toLowerCase(), title, date, featured: true });

describe("HomeProjects", () => {
  it("shows the two newest featured projects", () => {
    render(
      <HomeProjects
        locale="en"
        projects={[
          featured("Oldest", "2023"),
          featured("Older", "2024"),
          featured("Newer", "2025"),
          createProject({ slug: "other", title: "Other", date: "2026" }),
        ]}
      />,
    );
    expect(
      screen
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(["Newer", "Older"]);
    expect(
      screen.getByRole("link", { name: /case study.*Newer/ }),
    ).toHaveAttribute("href", "/en/projects/newer");
  });

  it("links to all projects in Portuguese", () => {
    render(<HomeProjects locale="pt" projects={[featured("One", "2025")]} />);
    expect(
      screen.getByRole("link", { name: "Ver todos os projetos" }),
    ).toHaveAttribute("href", "/pt/projects");
  });

  it("stays hidden without featured projects", () => {
    const { container } = render(
      <HomeProjects locale="en" projects={[createProject()]} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
