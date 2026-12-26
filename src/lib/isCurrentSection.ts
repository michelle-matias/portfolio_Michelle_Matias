/** Whether a link leads to the current page or to the section it belongs to. */
export function isCurrentSection(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
