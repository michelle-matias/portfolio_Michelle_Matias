import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SiteShell } from "@/components/layout/SiteShell";
import { getNavigation } from "@/lib/getNavigation";
import { isCurrentSection } from "@/lib/isCurrentSection";

const usePathname = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ usePathname }));

beforeEach(() => {
  usePathname.mockReturnValue("/en");
});

describe("isCurrentSection", () => {
  it.each([
    ["/en", "/en", true],
    ["/en", "/en/about", false],
    ["/pt/projects", "/pt/projects", true],
    ["/pt/projects", "/pt/projects/example", true],
    ["/pt/projects", "/pt/projects-archive", false],
  ])("link %s on page %s: %s", (href, pathname, expected) => {
    expect(isCurrentSection(href, pathname)).toBe(expected);
  });
});

describe("SiteShell", () => {
  it("links to the main content before anything else", () => {
    render(<SiteShell locale="en">Page</SiteShell>);
    const main = screen.getByRole("main");
    expect(main).toHaveTextContent("Page");
    expect(screen.getAllByRole("link")[0]).toHaveAttribute(
      "href",
      `#${main.id}`,
    );
  });
});

describe("MobileMenu", () => {
  const links = getNavigation("en");
  const renderMenu = () =>
    render(<MobileMenu links={links} label="Menu" navigationLabel="Main" />);
  const menuButton = () => screen.getByRole("button", { name: "Menu" });
  const openMenu = () => {
    renderMenu();
    fireEvent.click(menuButton());
  };

  it("is closed at first and opens with every link", () => {
    renderMenu();
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();

    fireEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(
      links.map((link) => link.label),
    );
  });

  it("marks only the current page", () => {
    usePathname.mockReturnValue("/en/about");
    openMenu();
    const list = within(screen.getByRole("list"));
    expect(list.getByRole("link", { current: "page" })).toHaveTextContent(
      "About",
    );
  });

  it("marks the section of a nested page", () => {
    usePathname.mockReturnValue("/en/projects/example");
    openMenu();
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("closes on Escape and returns focus to its button", () => {
    openMenu();
    screen.getByRole("link", { name: "About" }).focus();
    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    expect(menuButton()).toHaveFocus();
  });

  it("closes after navigating and when clicking outside", () => {
    openMenu();
    fireEvent.click(screen.getByRole("link", { name: "About" }));
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    expect(menuButton()).toHaveFocus();

    fireEvent.click(menuButton());
    fireEvent.pointerDown(document.body);
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
  });
});
