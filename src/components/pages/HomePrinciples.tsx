import { ListChecks } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homePrinciplesText } from "@/content/pages/homePrinciples";
import { localize, type Locale } from "@/lib/i18n";

export function HomePrinciples({ locale }: { locale: Locale }) {
  const text = localize(homePrinciplesText, locale);

  return (
    <section
      aria-labelledby="principles"
      className="page-container pt-(--section-padding)"
    >
      <div className="grid reveal items-center gap-space-lg rounded-lg border bg-surface-soft p-space-lg lg:grid-cols-3 lg:p-space-xl">
        <SectionHeading
          id="principles"
          label={text.label}
          title={text.title}
          description={text.description}
          className="lg:col-span-2"
        />
        <Card>
          <h3 className="flex items-center gap-space-sm font-mono text-code-lg text-accent">
            <ListChecks aria-hidden="true" className="size-4 shrink-0" />
            {text.highlightTitle}
          </h3>
          <p className="mt-space-sm">{text.highlight}</p>
        </Card>
      </div>
    </section>
  );
}
