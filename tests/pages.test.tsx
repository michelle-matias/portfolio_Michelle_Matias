import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";
import AboutPage from "@/app/[locale]/about/page";
import ContactPage from "@/app/[locale]/contact/page";
import HomePage from "@/app/[locale]/page";
import ProjectsPage from "@/app/[locale]/projects/page";
import ResumePage from "@/app/[locale]/resume/page";
import SkillsPage from "@/app/[locale]/skills/page";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string>>;
};
type Page = (props: PageProps) => Promise<ReactElement>;

const pages: [string, Page, string, string][] = [
  ["/", HomePage, "software development", "desenvolvimento de software"],
  ["/about", AboutPage, "a new challenge", "um novo desafio"],
  ["/skills", SkillsPage, "Technical Skills", "Competências técnicas"],
  ["/projects", ProjectsPage, "Projects", "Projetos"],
  ["/resume", ResumePage, "Résumé", "Currículo"],
  ["/contact", ContactPage, "Let's talk", "Vamos conversar"],
];

const renderPage = async (Page: Page, locale: string) =>
  render(
    await Page({
      params: Promise.resolve({ locale }),
      searchParams: Promise.resolve({}),
    }),
  );

describe("page structure", () => {
  it.each(pages)(
    "%s has one h1 in each language and leaves the main landmark to the layout",
    async (_route, Page, english, portuguese) => {
      const { unmount } = await renderPage(Page, "en");
      expect(screen.queryByRole("main")).not.toBeInTheDocument();
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        english,
      );
      unmount();

      await renderPage(Page, "pt");
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        portuguese,
      );
    },
  );

  it("does not exist in other languages", async () => {
    await expect(renderPage(HomePage, "fr")).rejects.toThrow();
  });
});
