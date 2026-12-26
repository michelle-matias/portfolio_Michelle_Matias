import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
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
  const { text } = await getPageText(params);

  return (
    <PagePlaceholder
      title={text.pageTitles.resume}
      description={text.pagePlaceholder}
    />
  );
}
