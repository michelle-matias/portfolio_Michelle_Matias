import type { Metadata } from "next";
import { profile } from "@/content/profile";
import {
  addLocale,
  defaultLocale,
  languageTags,
  locales,
  type Locale,
} from "@/lib/i18n";

export const sharingImageSize = { width: 1200, height: 630 };

/** The address of a page in each language, for search engines. */
export function getLanguageAddresses(path: string) {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [languageTags[locale], addLocale(path, locale)]),
    ),
    "x-default": addLocale(path, defaultLocale),
  };
}

type PageDetails = {
  locale: Locale;
  /** Without the language, such as `/about`. */
  path: string;
  /** Left out on the Home page, which uses the title of the site. */
  title?: string;
  description: string;
};

/** What search engines, browser tabs and shared links show about a page. */
export function getPageMetadata({
  locale,
  path,
  title,
  description,
}: PageDetails): Metadata {
  const address = addLocale(path, locale);
  const image = {
    url: addLocale("/sharing-image.png", locale),
    alt: `${profile.name}, ${profile.title[locale]}`,
    ...sharingImageSize,
  };

  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: address,
      languages: getLanguageAddresses(path),
    },
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: languageTags[locale].replace("-", "_"),
      url: address,
      description,
      images: image,
    },
    twitter: { card: "summary_large_image" },
  };
}
