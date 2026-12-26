import type { Text } from "@/lib/i18n";

type NavigationLink = {
  label: Text;
  /** Without the language, which `getNavigation` adds. */
  href: string;
};

/** The main pages, in the order shown in the header and footer. */
export const navigation: NavigationLink[] = [
  { label: { en: "Home", pt: "Início" }, href: "/" },
  { label: { en: "About", pt: "Sobre" }, href: "/about" },
  { label: { en: "Projects", pt: "Projetos" }, href: "/projects" },
  { label: { en: "Skills", pt: "Competências" }, href: "/skills" },
  { label: { en: "Résumé", pt: "Currículo" }, href: "/resume" },
  { label: { en: "Contact", pt: "Contacto" }, href: "/contact" },
];
