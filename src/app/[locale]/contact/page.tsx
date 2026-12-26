import type { Metadata } from "next";
import { ContactOverview } from "@/components/pages/ContactOverview";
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
  const { locale } = await getPageText(params);

  return <ContactOverview locale={locale} />;
}
