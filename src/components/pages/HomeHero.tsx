import { ArrowRight, FileText, GraduationCap } from "lucide-react";
import { ArchedImage } from "@/components/ui/ArchedImage";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { CodeSnippet } from "@/components/ui/CodeSnippet";
import { interfaceText } from "@/content/interface";
import { homeText } from "@/content/pages/home";
import { profile as siteProfile } from "@/content/profile";
import { getProfessionalLinks } from "@/lib/getProfessionalLinks";
import { addLocale, localize, type Locale } from "@/lib/i18n";
import type { Profile } from "@/types/content";

/** Decoration only. The same facts are in the text of the page. */
const snippet = `const michelle = {
  studies: "software",
  values: ["teamwork"],
};`;

type HomeHeroProps = { locale: Locale; profile?: Profile };

export function HomeHero({ locale, profile = siteProfile }: HomeHeroProps) {
  const text = localize(homeText, locale);
  const { name, title, availability, photo } = localize(profile, locale);
  const links = getProfessionalLinks(
    profile.links,
    localize(interfaceText.footer.email, locale),
  );

  return (
    <section className="page-container page-section">
      <div className="grid items-center gap-space-xl lg:grid-cols-[7fr_5fr]">
        <div>
          {availability && (
            <div className="mb-space-lg">
              <Badge>{availability}</Badge>
            </div>
          )}
          <p className="flex items-center gap-3 font-mono text-code-lg text-accent">
            {text.greeting}
            <span aria-hidden="true" className="h-px w-8 bg-decorative" />
          </p>
          <p className="mt-space-xs font-display text-headline-lg">{name}</p>
          <p className="mt-space-xs font-mono text-code-lg text-text-muted">
            {title}
          </p>
          <h1 className="mt-space-lg">
            {text.headline}{" "}
            <em className="text-accent">{text.headlineEmphasis}</em>
          </h1>
          <p className="mt-space-md max-w-prose text-body-lg text-text-muted">
            {text.introduction}
          </p>
          <div className="mt-space-lg flex flex-wrap gap-space-sm">
            <ButtonLink href={addLocale("/projects", locale)}>
              {text.exploreProjects}
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink href={addLocale("/resume", locale)} variant="secondary">
              <FileText aria-hidden="true" className="size-4" />
              {text.viewResume}
            </ButtonLink>
          </div>
          {links.length > 0 && (
            <ul
              aria-label={text.links}
              className="mt-space-md flex flex-wrap gap-x-space-md"
            >
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-block py-2 font-mono text-code-lg text-accent underline decoration-decorative underline-offset-4 enabled-hover:decoration-current"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="relative mx-auto w-full max-w-96 pb-space-xl">
          {photo ? (
            <ArchedImage
              {...photo}
              preload
              sizes="(min-width: 28rem) 24rem, 100vw"
              className="aspect-4/5"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex aspect-4/5 items-center justify-center arch border bg-panel shadow-card"
            >
              <span className="font-display text-display text-accent italic">
                {name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")}
              </span>
            </div>
          )}
          <div className="absolute top-space-xl right-0 flex max-w-56 items-center gap-space-sm rounded-md border glass p-space-sm shadow-card lg:-right-space-lg">
            <GraduationCap
              aria-hidden="true"
              className="size-5 shrink-0 text-accent"
            />
            <div>
              <p className="font-mono text-code-sm text-text-muted">
                {text.focusTitle}
              </p>
              <p className="text-body-sm">{text.focus}</p>
            </div>
          </div>
          <CodeSnippet
            fileName="michelle.ts"
            code={snippet}
            className="absolute bottom-0 left-0 max-w-72 shadow-raised lg:-left-space-lg"
          />
        </div>
      </div>
    </section>
  );
}
