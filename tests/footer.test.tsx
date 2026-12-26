import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/layout/Footer";
import { getNavigation } from "@/lib/getNavigation";

const linkNames = (container: HTMLElement) =>
  within(container)
    .getAllByRole("link")
    .map((link) => link.textContent);

describe("Footer", () => {
  it("uses the same navigation as the header", () => {
    render(<Footer locale="en" />);
    expect(
      linkNames(screen.getByRole("navigation", { name: "Navigation" })),
    ).toEqual(getNavigation("en").map(({ label }) => label));
  });

  it("shows only the professional links that exist", () => {
    render(<Footer locale="en" links={{ github: "https://example.com" }} />);
    expect(linkNames(screen.getByRole("region", { name: "Connect" }))).toEqual([
      "GitHub",
    ]);
  });

  it("writes the email address as a mail link", () => {
    render(<Footer locale="en" links={{ email: "name@example.com" }} />);
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      "mailto:name@example.com",
    );
  });

  it("hides the section when there are no professional links", () => {
    render(<Footer locale="en" links={{}} />);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });
});
