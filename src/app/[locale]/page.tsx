import { HomeContact } from "@/components/pages/HomeContact";
import { HomeHero } from "@/components/pages/HomeHero";
import { HomeTechnologies } from "@/components/pages/HomeTechnologies";
import { getPageText } from "@/lib/getPageText";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await getPageText(params);

  return (
    <>
      <HomeHero locale={locale} />
      <HomeTechnologies locale={locale} />
      <HomeContact locale={locale} />
    </>
  );
}
