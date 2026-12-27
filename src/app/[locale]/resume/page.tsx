import type { Metadata } from "next";
import { ResumeOverview } from "@/components/pages/ResumeOverview";
import { getPageMetadata } from "@/lib/getPageMetadata";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/resume">): Promise<Metadata> {
  const { locale, text } = await getPageText(params);

  return getPageMetadata({
    locale,
    path: "/resume",
    title: text.pageTitles.resume,
    description: text.pageDescriptions.resume,
  });
}

export default async function ResumePage({
  params,
}: PageProps<"/[locale]/resume">) {
  const { locale, text } = await getPageText(params);

  return <ResumeOverview locale={locale} title={text.pageTitles.resume} />;
}
