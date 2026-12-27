import { ArrowLeft, ArrowRight, Code, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SplitSection } from "@/components/ui/SplitSection";
import { TagList } from "@/components/ui/Tag";
import { interfaceText } from "@/content/interface";
import { caseStudyText } from "@/content/pages/caseStudy";
import { projects as siteProjects } from "@/content/projects";
import { formatPartialDate } from "@/lib/formatPartialDate";
import { addLocale, localize, type Locale } from "@/lib/i18n";
import { joinClasses } from "@/lib/joinClasses";
import { getNeighbouringProjects } from "@/lib/projects";
import type { Project } from "@/types/content";
import { ScreenshotGallery } from "./ScreenshotGallery";

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-prose list-disc space-y-space-sm pl-space-md text-body-lg marker:text-decorative">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

type CaseStudyProps = {
  locale: Locale;
  project: Project;
  /** All projects, to link to the previous and next ones. */
  projects?: Project[];
};

/** Optional sections are left out when the project has no content for them. */
export function CaseStudy({
  locale,
  project,
  projects = siteProjects,
}: CaseStudyProps) {
  const text = localize(caseStudyText, locale);
  const linkText = localize(interfaceText.projectCard, locale);
  const { title, category, description, cover, caseStudy } = localize(
    project,
    locale,
  );
  const { previous, next } = getNeighbouringProjects(project.slug, projects);

  return (
    <article className="page-container space-y-space-xl page-section">
      <header>
        <Link
          href={addLocale("/projects", locale)}
          className="inline-flex items-center gap-2 py-2 text-button text-accent underline-offset-4 enabled-hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {text.allProjects}
        </Link>
        <p className="mt-space-md flex flex-wrap gap-x-space-md font-mono text-code-lg text-accent">
          {category}
          <time dateTime={project.date} className="text-text-muted">
            {formatPartialDate(project.date, locale)}
          </time>
        </p>
        <h1 className="mt-space-sm">{title}</h1>
        <p className="mt-space-md mb-space-md max-w-prose text-body-lg text-text-muted">
          {description}
        </p>
        <TagList label={linkText.technologies} tags={project.technologies} />
        {(project.repositoryUrl || project.demoUrl) && (
          <div className="mt-space-lg flex flex-wrap gap-space-sm">
            {project.demoUrl && (
              <ButtonLink href={project.demoUrl}>
                <ExternalLink aria-hidden="true" className="size-4" />
                {linkText.liveDemo}
              </ButtonLink>
            )}
            {project.repositoryUrl && (
              <ButtonLink href={project.repositoryUrl} variant="secondary">
                <Code aria-hidden="true" className="size-4" />
                {linkText.sourceCode}
              </ButtonLink>
            )}
          </div>
        )}
        <Image
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          preload
          sizes="(min-width: 80rem) 70rem, 100vw"
          className="mt-space-xl h-auto w-full rounded-md border shadow-card"
        />
      </header>

      <SplitSection id="overview" title={text.overview}>
        <p className="max-w-prose text-body-lg">{caseStudy.overview}</p>
      </SplitSection>

      {caseStudy.objectives.length > 0 && (
        <SplitSection id="objectives" title={text.objectives}>
          <TextList items={caseStudy.objectives} />
        </SplitSection>
      )}

      {caseStudy.functionalities.length > 0 && (
        <SplitSection id="functionalities" title={text.functionalities}>
          <ul className="grid grid-cols-1 gap-gutter md:grid-cols-2">
            {caseStudy.functionalities.map((item) => (
              <Card as="li" key={item}>
                {item}
              </Card>
            ))}
          </ul>
        </SplitSection>
      )}

      {caseStudy.screenshots.length > 0 && (
        <SplitSection id="screenshots" title={text.screenshots}>
          <ScreenshotGallery
            screenshots={caseStudy.screenshots}
            enlargeLabel={text.enlarge}
            closeLabel={text.closeImage}
          />
        </SplitSection>
      )}

      {caseStudy.contributions.length > 0 && (
        <SplitSection id="contributions" title={text.contributions}>
          <TextList items={caseStudy.contributions} />
        </SplitSection>
      )}

      {caseStudy.implementation && (
        <SplitSection id="implementation" title={text.implementation}>
          <p className="max-w-prose text-body-lg">{caseStudy.implementation}</p>
        </SplitSection>
      )}

      {caseStudy.challenges.length > 0 && (
        <SplitSection id="challenges" title={text.challenges}>
          <ul className="space-y-gutter">
            {caseStudy.challenges.map(({ challenge, solution }) => (
              <Card as="li" key={challenge}>
                <h3 className="text-headline-sm">{challenge}</h3>
                <div className="mt-space-md rounded bg-surface-soft p-space-md">
                  <p className="font-mono text-code-lg text-accent">
                    {text.solution}
                  </p>
                  <p className="mt-space-xs">{solution}</p>
                </div>
              </Card>
            ))}
          </ul>
        </SplitSection>
      )}

      {caseStudy.learnings.length > 0 && (
        <SplitSection id="learnings" title={text.learnings}>
          <TextList items={caseStudy.learnings} />
        </SplitSection>
      )}

      {(previous || next) && (
        <nav
          aria-label={text.otherProjects}
          className="flex flex-wrap justify-between gap-space-lg border-t pt-space-lg"
        >
          {previous && (
            <NeighbourLink
              locale={locale}
              project={previous}
              label={text.previous}
              direction="previous"
            />
          )}
          {next && (
            <NeighbourLink
              locale={locale}
              project={next}
              label={text.next}
              direction="next"
            />
          )}
        </nav>
      )}
    </article>
  );
}

type NeighbourLinkProps = {
  locale: Locale;
  project: Project;
  label: string;
  direction: "previous" | "next";
};

function NeighbourLink({
  locale,
  project,
  label,
  direction,
}: NeighbourLinkProps) {
  const Arrow = direction === "previous" ? ArrowLeft : ArrowRight;

  return (
    <Link
      href={addLocale(`/projects/${project.slug}`, locale)}
      className={joinClasses(
        "group flex items-center gap-space-sm",
        direction === "next" && "ml-auto flex-row-reverse text-right",
      )}
    >
      <Arrow aria-hidden="true" className="size-5 shrink-0 text-accent" />
      <span>
        <span className="block font-mono text-code-lg text-text-muted">
          {label}
        </span>
        <span className="font-display text-headline-sm underline-offset-4 group-hover:underline">
          {localize(project.title, locale)}
        </span>
      </span>
    </Link>
  );
}
