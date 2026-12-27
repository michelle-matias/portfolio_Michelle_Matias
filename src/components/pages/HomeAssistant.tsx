import { Assistant } from "@/components/pages/Assistant";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { navigation } from "@/content/navigation";
import { assistantText } from "@/content/pages/assistant";
import { projects } from "@/content/projects";
import { addLocale, localize, type Locale } from "@/lib/i18n";

/** The name of every page that an answer can link to, by address. */
function getPageNames(locale: Locale) {
  return Object.fromEntries([
    ...navigation.map(({ href, label }) => [
      addLocale(href, locale),
      label[locale],
    ]),
    ...projects.map(({ slug, title }) => [
      addLocale(`/projects/${slug}`, locale),
      localize(title, locale),
    ]),
  ]) as Record<string, string>;
}

/** Renders nothing without a key, because no question could be answered. */
export function HomeAssistant({ locale }: { locale: Locale }) {
  if (!process.env.ANTHROPIC_API_KEY) return null;

  const text = localize(assistantText, locale);

  return (
    <section
      aria-labelledby="assistant"
      className="page-container pt-(--section-padding)"
    >
      <div className="grid reveal grid-cols-1 gap-space-lg rounded-lg border bg-surface p-space-md shadow-card md:p-space-lg lg:grid-cols-2 lg:gap-space-xl lg:p-space-xl">
        <div>
          <SectionHeading
            id="assistant"
            title={text.title}
            description={text.description}
          />
          <p className="mt-space-md max-w-prose text-text-muted">
            {text.notice}
          </p>
        </div>
        <Assistant
          text={text}
          locale={locale}
          pageNames={getPageNames(locale)}
        />
      </div>
    </section>
  );
}
