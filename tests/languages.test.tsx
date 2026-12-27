/// <reference types="vite/client" />
import { render, screen } from "@testing-library/react";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  addLocale,
  getPreferredLocale,
  locales,
  localize,
  removeLocale,
} from "@/lib/i18n";
import { proxy } from "@/proxy";

const usePathname = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ usePathname }));

beforeEach(() => {
  usePathname.mockReturnValue("/en");
});

/** The path of every text that is missing or empty in some language. */
function findIncompleteTexts(value: unknown, path: string): string[] {
  if (typeof value !== "object" || value === null) return [];

  const record = value as Record<string, unknown>;
  if (locales.some((locale) => locale in record)) {
    return locales
      .filter((locale) => {
        const text = record[locale];
        return typeof text !== "string" || text.trim() === "";
      })
      .map((locale) => `${path}.${locale}`);
  }
  return Object.entries(record).flatMap(([key, item]) =>
    findIncompleteTexts(item, `${path}.${key}`),
  );
}

/** Every pair of texts that is the same in English and Portuguese. */
function findUntranslated(value: unknown): string[] {
  if (typeof value !== "object" || value === null) return [];

  const { en, pt } = value as Record<string, unknown>;
  if (typeof en === "string") return en === pt ? [en] : [];
  return Object.values(value).flatMap(findUntranslated);
}

describe("translations", () => {
  it("differ from the English text, except for words shared by both", () => {
    const content = import.meta.glob("../src/content/**/*.ts", { eager: true });
    const untranslated = new Set(findUntranslated({ ...content }));
    expect([...untranslated].sort()).toEqual(["Email", "Fátima", "Menu"]);
  });

  it("exist for every text of the site", () => {
    const content = import.meta.glob("../src/content/**/*.ts", { eager: true });
    expect(Object.keys(content)).not.toHaveLength(0);
    expect(findIncompleteTexts({ ...content }, "content")).toEqual([]);
  });

  it("are reported when missing or empty", () => {
    const incomplete = { a: { en: "Only English" }, b: [{ en: "", pt: "b" }] };
    expect(findIncompleteTexts(incomplete, "x")).toEqual([
      "x.a.pt",
      "x.b.0.en",
    ]);
  });
});

describe("localize", () => {
  it("reads texts at any depth and keeps other values", () => {
    const value = {
      title: { en: "Title", pt: "Título" },
      items: [{ en: "One", pt: "Um" }],
      year: 2025,
      name: "GitHub",
    };
    expect(localize(value, "pt")).toEqual({
      title: "Título",
      items: ["Um"],
      year: 2025,
      name: "GitHub",
    });
  });
});

describe("addresses", () => {
  it.each([
    ["/", "/pt"],
    ["/about", "/pt/about"],
    ["/projects/example", "/pt/projects/example"],
  ])("%s is %s in Portuguese", (path, localized) => {
    expect(addLocale(path, "pt")).toBe(localized);
    expect(removeLocale(localized)).toBe(path);
  });

  it("only treats a whole segment as a language", () => {
    expect(removeLocale("/entry")).toBe("/entry");
  });
});

describe("preferred language", () => {
  it.each([
    [null, "en"],
    ["", "en"],
    ["pt-PT,pt;q=0.9,en;q=0.8", "pt"],
    ["en;q=0.5, pt;q=0.9", "pt"],
    ["fr-FR,fr;q=0.9,pt-BR;q=0.4", "pt"],
    ["pt;q=0,en;q=0.1", "en"],
    ["de,fr", "en"],
  ])("%s gives %s", (header, expected) => {
    expect(getPreferredLocale(header)).toBe(expected);
  });
});

describe("proxy", () => {
  const visit = (path: string) =>
    proxy(
      new NextRequest(`https://example.com${path}`, {
        headers: { "accept-language": "pt-PT" },
      }),
    );

  it("adds the preferred language and keeps the rest of the address", () => {
    expect(visit("/")?.headers.get("location")).toBe("https://example.com/pt");
    expect(visit("/projects?tag=css")?.headers.get("location")).toBe(
      "https://example.com/pt/projects?tag=css",
    );
  });

  it("respects a language that is already in the address", () => {
    expect(visit("/en/about")).toBeUndefined();
  });
});

describe("LanguageSwitch", () => {
  it("links to the same page in each language and marks the current one", () => {
    usePathname.mockReturnValue("/en/projects/example");
    render(<LanguageSwitch currentLocale="en" label="Language" />);

    expect(screen.getByRole("list", { name: "Language" })).toBeInTheDocument();
    expect(screen.getByRole("link", { current: true })).toHaveAttribute(
      "href",
      "/en/projects/example",
    );
    const portuguese = screen.getByRole("link", { name: /Português/ });
    expect(portuguese).toHaveAttribute("href", "/pt/projects/example");
    expect(portuguese).toHaveAttribute("lang", "pt-PT");
  });
});

describe("SiteShell in Portuguese", () => {
  it("shows Portuguese text and keeps the visitor in Portuguese", () => {
    usePathname.mockReturnValue("/pt");
    render(<SiteShell locale="pt">Página</SiteShell>);

    expect(
      screen.getByRole("link", { name: "Saltar para o conteúdo principal" }),
    ).toBeInTheDocument();
    for (const link of screen.getAllByRole("link", { name: "Projetos" })) {
      expect(link).toHaveAttribute("href", "/pt/projects");
    }
  });
});
