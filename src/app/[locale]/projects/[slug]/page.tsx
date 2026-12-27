import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/pages/CaseStudy";
import { projects } from "@/content/projects";
import { getPageMetadata } from "@/lib/getPageMetadata";
import { getPageText } from "@/lib/getPageText";
import { localize } from "@/lib/i18n";
import { getProjectBySlug } from "@/lib/projects";

/** Every published project is prerendered. Other addresses return a 404. */
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type CaseStudyPageProps = PageProps<"/[locale]/projects/[slug]">;

async function getPageProject(params: CaseStudyPageProps["params"]) {
  const { locale } = await getPageText(params);
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();

  return { locale, project };
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { locale, project } = await getPageProject(params);
  const { title, description } = localize(project, locale);

  return getPageMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title,
    description,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { locale, project } = await getPageProject(params);

  return <CaseStudy locale={locale} project={project} />;
}
