import { removeLocale } from "./i18n";

/** Whether a link leads to the current page or to the section it belongs to. */
export function isCurrentSection(href: string, pathname: string) {
  if (removeLocale(href) === "/") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
