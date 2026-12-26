import { render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import AboutPage from "@/app/about/page";
import ContactPage from "@/app/contact/page";
import HomePage from "@/app/page";
import ProjectsPage from "@/app/projects/page";
import ResumePage from "@/app/resume/page";
import SkillsPage from "@/app/skills/page";

const pages: [string, ComponentType][] = [
  ["/", HomePage],
  ["/about", AboutPage],
  ["/skills", SkillsPage],
  ["/projects", ProjectsPage],
  ["/resume", ResumePage],
  ["/contact", ContactPage],
];

describe("page structure", () => {
  it.each(pages)(
    "%s has one h1 and leaves the main landmark to the layout",
    (_route, Page) => {
      render(<Page />);

      expect(screen.queryByRole("main")).not.toBeInTheDocument();
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    },
  );
});
