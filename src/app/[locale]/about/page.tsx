import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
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
  const { text } = await getPageText(params);

  return (
    <PagePlaceholder
      title={text.pageTitles.about}
      description={text.pagePlaceholder}
    />
  );
}
