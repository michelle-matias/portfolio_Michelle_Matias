import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/skills">): Promise<Metadata> {
  const { text } = await getPageText(params);
  return { title: text.pageTitles.skills };
}

export default async function SkillsPage({
  params,
}: PageProps<"/[locale]/skills">) {
  const { text } = await getPageText(params);

  return (
    <PagePlaceholder
      title={text.pageTitles.skills}
      description={text.pagePlaceholder}
    />
  );
}
