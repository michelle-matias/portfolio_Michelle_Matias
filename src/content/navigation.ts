export type NavigationLink = { label: string; href: string };

/** The main pages, in the order shown in the header and footer. */
export const navigation: NavigationLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Résumé", href: "/resume" },
  { label: "Contact", href: "/contact" },
];
