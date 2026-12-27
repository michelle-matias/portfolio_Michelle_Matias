import type { MetadataRoute } from "next";
import { navigation } from "@/content/navigation";
import { projects } from "@/content/projects";
import { getLanguageAddresses } from "@/lib/getPageMetadata";
import { addLocale, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/siteUrl";

/** Every page and project, in every language. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map(({ href }) => href),
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ];

  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(getLanguageAddresses(path)).map(([language, address]) => [
        language,
        siteUrl + address,
      ]),
    );

    return locales.map((locale) => ({
      url: siteUrl + addLocale(path, locale),
      alternates: { languages },
    }));
  });
}
