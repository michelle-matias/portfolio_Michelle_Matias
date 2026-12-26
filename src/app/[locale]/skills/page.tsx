import type { Metadata } from "next";
import { SkillsOverview } from "@/components/pages/SkillsOverview";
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
  const { locale, text } = await getPageText(params);

  return <SkillsOverview locale={locale} title={text.pageTitles.skills} />;
}
