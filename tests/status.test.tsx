import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import UnknownPage from "@/app/[locale]/[...path]/page";
import ErrorPage from "@/app/[locale]/error";
import NotFound from "@/app/[locale]/not-found";

const usePathname = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  usePathname,
}));

beforeEach(() => {
  usePathname.mockReturnValue("/en/unknown");
});

describe("404 page", () => {
  it.each([
    ["/en/unknown", "Page not found", "Go to Home", "See my projects", "/en"],
    [
      "/pt/unknown",
      "Página não encontrada",
      "Ir para o início",
      "Ver os meus projetos",
      "/pt",
    ],
    ["/file.pdf", "Page not found", "Go to Home", "See my projects", "/en"],
  ])(
    "%s says what happened and links to Home and Projects",
    (path, title, home, projects, homeHref) => {
      usePathname.mockReturnValue(path);
      render(<NotFound />);

      expect(
        screen.getByRole("heading", { level: 1, name: title }),
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: home })).toHaveAttribute(
        "href",
        homeHref,
      );
      expect(screen.getByRole("link", { name: projects })).toHaveAttribute(
        "href",
        `${homeHref}/projects`,
      );
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    },
  );

  it("is used for every address without a page", () => {
    expect(() => UnknownPage()).toThrow("404");
  });
});

describe("error page", () => {
  it("hides technical details and lets the visitor try again", () => {
    const retry = vi.fn();
    render(<ErrorPage error={new Error("secret detail")} retry={retry} />);

    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Something went wrong");
    expect(alert).not.toHaveTextContent("secret detail");

    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("speaks Portuguese on Portuguese pages", () => {
    usePathname.mockReturnValue("/pt/about");
    render(<ErrorPage error={undefined} retry={() => {}} />);

    expect(
      screen.getByRole("button", { name: "Tentar novamente" }),
    ).toBeInTheDocument();
  });
});
