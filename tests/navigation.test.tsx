import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SiteShell } from "@/components/layout/SiteShell";
import { navigation } from "@/content/navigation";
import { isCurrentSection } from "@/lib/isCurrentSection";

const usePathname = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ usePathname }));

beforeEach(() => {
  usePathname.mockReturnValue("/");
});

describe("isCurrentSection", () => {
  it.each([
    ["/", "/", true],
    ["/", "/about", false],
    ["/projects", "/projects", true],
    ["/projects", "/projects/example", true],
    ["/projects", "/projects-archive", false],
  ])("link %s on page %s: %s", (href, pathname, expected) => {
    expect(isCurrentSection(href, pathname)).toBe(expected);
  });
});

describe("SiteShell", () => {
  it("links to the main content before anything else", () => {
    render(<SiteShell>Page</SiteShell>);
    const main = screen.getByRole("main");
    expect(main).toHaveTextContent("Page");
    expect(screen.getAllByRole("link")[0]).toHaveAttribute(
      "href",
      `#${main.id}`,
    );
  });
});

describe("MobileMenu", () => {
  const menuButton = () => screen.getByRole("button", { name: "Menu" });
  const openMenu = () => {
    render(<MobileMenu />);
    fireEvent.click(menuButton());
  };

  it("is closed at first and opens with every link", () => {
    render(<MobileMenu />);
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();

    fireEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(
      navigation.map((link) => link.label),
    );
  });

  it("marks only the current page", () => {
    usePathname.mockReturnValue("/about");
    openMenu();
    const list = within(screen.getByRole("list"));
    expect(list.getByRole("link", { current: "page" })).toHaveTextContent(
      "About",
    );
  });

  it("marks the section of a nested page", () => {
    usePathname.mockReturnValue("/projects/example");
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
