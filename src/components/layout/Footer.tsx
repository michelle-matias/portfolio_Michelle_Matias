import Link from "next/link";
import { navigation } from "@/content/navigation";
import { profile } from "@/content/profile";
import type { ProfileLinks } from "@/types/content";

const linkClasses =
  "inline-block py-1 underline-offset-4 enabled-hover:underline";

/** Only the links the owner has provided. */
function getProfessionalLinks({ github, linkedin, email }: ProfileLinks) {
  return [
    { label: "GitHub", href: github },
    { label: "LinkedIn", href: linkedin },
    { label: "Email", href: email && `mailto:${email}` },
  ].filter((link): link is { label: string; href: string } =>
    Boolean(link.href),
  );
}

type FooterProps = { links?: ProfileLinks };

export function Footer({ links = profile.links }: FooterProps) {
  const professionalLinks = getProfessionalLinks(links);

  return (
    <footer className="inverse">
      <div className="page-container py-space-xl">
        <div className="grid gap-space-lg md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="font-display text-headline-sm">{profile.name}</p>
            <p className="mt-space-xs font-mono text-code-lg text-decorative">
              {profile.title}
            </p>
          </div>
          <nav aria-labelledby="footer-navigation">
            <h2
              id="footer-navigation"
              className="mb-space-sm font-mono text-code-lg text-decorative"
            >
              Navigation
            </h2>
            <ul>
              {navigation.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className={linkClasses}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {professionalLinks.length > 0 && (
            <section aria-labelledby="footer-links">
              <h2
                id="footer-links"
                className="mb-space-sm font-mono text-code-lg text-decorative"
              >
                Connect
              </h2>
              <ul>
                {professionalLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className={linkClasses}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <p className="mt-space-xl border-t border-decorative/40 pt-space-md text-body-sm">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
