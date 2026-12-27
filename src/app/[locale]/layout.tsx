import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { profile } from "@/content/profile";
import { getPageText } from "@/lib/getPageText";
import { siteUrl } from "@/lib/siteUrl";
import { locales } from "@/lib/i18n";

/** Other languages do not exist: they get `global-not-found.tsx`. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { text } = await getPageText(params);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: text.siteTitle, template: `%s | ${profile.name}` },
    description: text.siteDescription,
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await getPageText(params);

  return <SiteDocument locale={locale}>{children}</SiteDocument>;
}
