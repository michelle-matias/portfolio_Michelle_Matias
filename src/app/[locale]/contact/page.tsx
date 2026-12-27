import type { Metadata } from "next";
import { ContactOverview } from "@/components/pages/ContactOverview";
import { getPageMetadata } from "@/lib/getPageMetadata";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale, text } = await getPageText(params);

  return getPageMetadata({
    locale,
    path: "/contact",
    title: text.pageTitles.contact,
    description: text.pageDescriptions.contact,
  });
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await getPageText(params);

  return <ContactOverview locale={locale} />;
}
