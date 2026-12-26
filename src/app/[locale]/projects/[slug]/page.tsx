import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { getPageText } from "@/lib/getPageText";

/**
 * Reusable case study route. Project content will be loaded from
 * `src/content` in the issue that implements the case study template.
 */
export default async function ProjectCaseStudyPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { text } = await getPageText(params);

  return (
    <PagePlaceholder
      title={text.pageTitles.caseStudy}
      description={text.pagePlaceholder}
    />
  );
}
