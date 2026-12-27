import type { Metadata } from "next";
import { SkillsOverview } from "@/components/pages/SkillsOverview";
import { getPageMetadata } from "@/lib/getPageMetadata";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/skills">): Promise<Metadata> {
  const { locale, text } = await getPageText(params);

  return getPageMetadata({
    locale,
    path: "/skills",
    title: text.pageTitles.skills,
    description: text.pageDescriptions.skills,
  });
}

export default async function SkillsPage({
  params,
}: PageProps<"/[locale]/skills">) {
  const { locale, text } = await getPageText(params);

  return <SkillsOverview locale={locale} title={text.pageTitles.skills} />;
}
