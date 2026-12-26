import type { Metadata } from "next";
import { ResumeOverview } from "@/components/pages/ResumeOverview";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/resume">): Promise<Metadata> {
  const { text } = await getPageText(params);
  return { title: text.pageTitles.resume };
}

export default async function ResumePage({
  params,
}: PageProps<"/[locale]/resume">) {
  const { locale, text } = await getPageText(params);

  return <ResumeOverview locale={locale} title={text.pageTitles.resume} />;
}
