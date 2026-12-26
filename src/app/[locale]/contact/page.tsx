import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { text } = await getPageText(params);
  return { title: text.pageTitles.contact };
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { text } = await getPageText(params);

  return (
    <PagePlaceholder
      title={text.pageTitles.contact}
      description={text.pagePlaceholder}
    />
  );
}
