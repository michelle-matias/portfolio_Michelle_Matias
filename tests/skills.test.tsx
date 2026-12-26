import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillsOverview } from "@/components/pages/SkillsOverview";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import type { Skill } from "@/types/content";
import { createProject } from "./fixtures/project";

const samples: Skill[] = [
  { name: "HTML", category: "language" },
  { name: "Git", category: "tool" },
  { name: { en: "Teamwork", pt: "Trabalho em equipa" }, category: "soft" },
];

describe("SkillsOverview", () => {
  it("groups the skills and hides empty groups", () => {
    render(
      <SkillsOverview
        locale="en"
        title="Skills"
        skills={samples}
        projects={[]}
      />,
    );
    const languages = screen.getByRole("list", { name: "Languages" });
    expect(within(languages).getByText("HTML")).toBeInTheDocument();
    expect(within(languages).queryByText("Git")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Databases" }),
    ).not.toBeInTheDocument();
  });

  it("links each skill to the projects that use it", () => {
    render(
      <SkillsOverview
        locale="pt"
        title="Competências"
        skills={samples}
        projects={[createProject({ technologies: ["HTML"] })]}
      />,
    );
    expect(screen.getByRole("term")).toHaveTextContent("HTML");
    expect(
      screen.getByRole("link", { name: "Sample project" }),
    ).toHaveAttribute("href", "/pt/projects/sample");
    expect(screen.getByText("Trabalho em equipa")).toBeInTheDocument();
  });

  it("does not mention projects when none uses the skills", () => {
    render(
      <SkillsOverview
        locale="en"
        title="Skills"
        skills={samples}
        projects={[]}
      />,
    );
    expect(screen.queryByText("Used in my projects")).not.toBeInTheDocument();
  });
});

describe("published skills", () => {
  const names = skills.map(({ name }) =>
    typeof name === "string" ? name : name.en,
  );

  it("are listed once", () => {
    expect(new Set(names).size).toBe(names.length);
  });

  it("include every technology of the published projects", () => {
    for (const { technologies } of projects) {
      for (const technology of technologies) {
        expect(names).toContain(technology);
      }
    }
  });
});
