import type { ProfileLinks } from "@/types/content";

/** Only the links the owner has provided. */
export function getProfessionalLinks(
  { github, linkedin, email }: ProfileLinks,
  emailLabel: string,
) {
  return [
    { label: "GitHub", href: github },
    { label: "LinkedIn", href: linkedin },
    { label: emailLabel, href: email && `mailto:${email}` },
  ].filter((link): link is { label: string; href: string } =>
    Boolean(link.href),
  );
}
