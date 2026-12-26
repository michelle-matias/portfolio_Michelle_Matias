import type { Metadata } from "next";
import { AboutIntroduction } from "@/components/pages/AboutIntroduction";
import { AboutStory } from "@/components/pages/AboutStory";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { text } = await getPageText(params);
  return { title: text.pageTitles.about };
}

export default async function AboutPage({
  params,
}: PageProps<"/[locale]/about">) {
  const { locale } = await getPageText(params);

  return (
    <>
      <AboutIntroduction locale={locale} />
      <AboutStory locale={locale} />
    </>
  );
}
