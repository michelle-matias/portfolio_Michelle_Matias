import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { generateMetadata as aboutMetadata } from "@/app/[locale]/about/page";
import { generateMetadata as contactMetadata } from "@/app/[locale]/contact/page";
import { generateMetadata as homeMetadata } from "@/app/[locale]/page";
import { generateMetadata as projectMetadata } from "@/app/[locale]/projects/[slug]/page";
import { generateMetadata as projectsMetadata } from "@/app/[locale]/projects/page";
import { generateMetadata as resumeMetadata } from "@/app/[locale]/resume/page";
import { generateMetadata as skillsMetadata } from "@/app/[locale]/skills/page";
import { projects } from "@/content/projects";
import { locales } from "@/lib/i18n";
import { sharingImageColours } from "@/styles/sharingImageColours";

const pageMetadata = [
  homeMetadata,
  aboutMetadata,
  projectsMetadata,
  skillsMetadata,
  resumeMetadata,
  contactMetadata,
];

function getAllMetadata() {
  return Promise.all(
    locales.flatMap((locale) => [
      ...pageMetadata.map((getMetadata) =>
        getMetadata({
          params: Promise.resolve({ locale }),
          searchParams: Promise.resolve({}),
        }),
      ),
      ...projects.map(({ slug }) =>
        projectMetadata({
          params: Promise.resolve({ locale, slug }),
          searchParams: Promise.resolve({}),
        }),
      ),
    ]),
  );
}

describe("page metadata", () => {
  it("has its own description and address on every page", async () => {
    const pages = await getAllMetadata();
    const descriptions = pages.map(({ description }) => description);
    const addresses = pages.map(({ alternates }) => alternates?.canonical);

    expect(descriptions.every(Boolean)).toBe(true);
    expect(new Set(descriptions).size).toBe(pages.length);
    expect(new Set(addresses).size).toBe(pages.length);
  });

  it("has a title on every page except Home, which uses the site title", async () => {
    const pages = await getAllMetadata();
    expect(pages.filter(({ title }) => !title)).toHaveLength(locales.length);
  });

  it("names the other language and a sharing image", async () => {
    const metadata = await aboutMetadata({
      params: Promise.resolve({ locale: "pt" }),
      searchParams: Promise.resolve({}),
    });
    expect(metadata.alternates).toEqual({
      canonical: "/pt/about",
      languages: {
        en: "/en/about",
        "pt-PT": "/pt/about",
        "x-default": "/en/about",
      },
    });
    expect(metadata.openGraph?.images).toMatchObject({
      url: "/pt/sharing-image.png",
    });
  });
});

describe("sitemap and robots file", () => {
  it("lists every page and project in every language", async () => {
    const pages = await getAllMetadata();
    const listed = sitemap().map(({ url }) => new URL(url).pathname);
    const addresses = pages.map(({ alternates }) => alternates?.canonical);
    expect(listed.toSorted()).toEqual(addresses.toSorted());
  });

  it("points search engines to the sitemap", () => {
    expect(robots().sitemap).toMatch(/^http.+\/sitemap\.xml$/);
  });
});

it("uses the colours of the design tokens in the images", () => {
  const tokens = readFileSync("src/styles/tokens.css", "utf8");
  const icon = readFileSync("src/app/icon.svg", "utf8");
  const iconColours = icon.match(/#[0-9a-f]{6}/g) ?? [];

  expect(iconColours).toHaveLength(2);
  for (const colour of [
    ...Object.values(sharingImageColours),
    ...iconColours,
  ]) {
    expect(tokens).toContain(colour);
  }
});
