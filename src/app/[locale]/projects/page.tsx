import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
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
  const { text } = await getPageText(params);

  return (
    <PagePlaceholder
      title={text.pageTitles.projects}
      description={text.pagePlaceholder}
    />
  );
}
