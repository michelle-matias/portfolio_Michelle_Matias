import { navigation } from "@/content/navigation";
import { addLocale, localize, type Locale } from "./i18n";

/** The main links, with labels and addresses in one language. */
export function getNavigation(locale: Locale) {
  return localize(navigation, locale).map(({ label, href }) => ({
    label,
    href: addLocale(href, locale),
  }));
}

export type NavigationItem = ReturnType<typeof getNavigation>[number];
