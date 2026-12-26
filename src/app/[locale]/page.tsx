import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { getPageText } from "@/lib/getPageText";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { text } = await getPageText(params);

  return (
    <PagePlaceholder
      title={text.pageTitles.home}
      description={text.pagePlaceholder}
    />
  );
}
