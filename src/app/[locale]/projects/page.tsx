import type { Metadata } from "next";
import { ProjectGallery } from "@/components/pages/ProjectGallery";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { text } = await getPageText(params);
  return { title: text.pageTitles.projects };
}

export default async function ProjectsPage({
  params,
}: PageProps<"/[locale]/projects">) {
  const { locale, text } = await getPageText(params);

  return <ProjectGallery locale={locale} title={text.pageTitles.projects} />;
}
