import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ContactOverview } from "@/components/pages/ContactOverview";
import { profile } from "@/content/profile";
import type { ProfileLinks } from "@/types/content";

const writeText = vi.fn();

beforeEach(() => {
  writeText.mockReset();
  vi.stubGlobal("navigator", { clipboard: { writeText } });
});

const allLinks = {
  email: "sample@example.com",
  github: "https://example.com/github",
  linkedin: "https://example.com/linkedin",
};

const renderContact = (links: ProfileLinks, locale: "en" | "pt" = "en") =>
  render(<ContactOverview locale={locale} profile={{ ...profile, links }} />);

describe("ContactOverview", () => {
  it("links to the email address and the profiles", () => {
    renderContact(allLinks);
    const href = (name: string) =>
      screen.getByRole("link", { name }).getAttribute("href");

    expect(href("sample@example.com")).toBe("mailto:sample@example.com");
    expect(href("GitHub")).toBe(allLinks.github);
    expect(href("LinkedIn")).toBe(allLinks.linkedin);
  });

  it("leaves out what the owner has not provided", () => {
    renderContact({ github: allLinks.github });
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("shows the form with fields that their labels reach", () => {
    renderContact(allLinks);
    expect(screen.getByRole("textbox", { name: "Your email" })).toBe(
      document.getElementById("email"),
    );
  });

  it("copies the email address and announces it", async () => {
    writeText.mockResolvedValue(undefined);
    renderContact(allLinks, "pt");
    expect(screen.getByRole("status")).toBeEmptyDOMElement();

    fireEvent.click(screen.getByRole("button", { name: "Copiar email" }));
    expect(await screen.findByText("Email copiado")).toBe(
      screen.getByRole("status"),
    );
    expect(writeText).toHaveBeenCalledWith(allLinks.email);
  });

  it("says so when copying is blocked", async () => {
    writeText.mockRejectedValue(new Error("blocked"));
    renderContact(allLinks);
    fireEvent.click(screen.getByRole("button", { name: "Copy email" }));
    expect(await screen.findByText(/could not be copied/)).toBeInTheDocument();
  });
});
