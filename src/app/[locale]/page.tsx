import type { Metadata } from "next";
import { HomeAssistant } from "@/components/pages/HomeAssistant";
import { HomeContact } from "@/components/pages/HomeContact";
import { HomeHero } from "@/components/pages/HomeHero";
import { HomePrinciples } from "@/components/pages/HomePrinciples";
import { HomeProjects } from "@/components/pages/HomeProjects";
import { HomeTechnologies } from "@/components/pages/HomeTechnologies";
import { getPageMetadata } from "@/lib/getPageMetadata";
import { getPageText } from "@/lib/getPageText";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale, text } = await getPageText(params);

  return getPageMetadata({
    locale,
    path: "/",
    description: text.siteDescription,
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await getPageText(params);

  return (
    <>
      <HomeHero locale={locale} />
      <HomeTechnologies locale={locale} />
      <HomeProjects locale={locale} />
      <HomePrinciples locale={locale} />
      <HomeAssistant locale={locale} />
      <HomeContact locale={locale} />
    </>
  );
}
