import type { Metadata } from "next";
import { ProjectGallery } from "@/components/pages/ProjectGallery";
import { getPageMetadata } from "@/lib/getPageMetadata";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale, text } = await getPageText(params);

  return getPageMetadata({
    locale,
    path: "/projects",
    title: text.pageTitles.projects,
    description: text.pageDescriptions.projects,
  });
}

export default async function ProjectsPage({
  params,
}: PageProps<"/[locale]/projects">) {
  const { locale, text } = await getPageText(params);

  return <ProjectGallery locale={locale} title={text.pageTitles.projects} />;
}
