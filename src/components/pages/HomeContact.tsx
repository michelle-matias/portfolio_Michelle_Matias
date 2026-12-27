import { Mail } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContactText } from "@/content/pages/homeContact";
import { profile as siteProfile } from "@/content/profile";
import { addLocale, localize, type Locale } from "@/lib/i18n";
import type { Profile } from "@/types/content";

type HomeContactProps = { locale: Locale; profile?: Profile };

export function HomeContact({
  locale,
  profile = siteProfile,
}: HomeContactProps) {
  const text = localize(homeContactText, locale);
  const { availability } = localize(profile, locale);

  return (
    <section
      aria-labelledby="say-hello"
      className="page-container page-section"
    >
      <div className="grid reveal items-center gap-space-lg rounded-lg border bg-panel p-space-lg shadow-card lg:grid-cols-[1fr_auto] lg:p-space-xl">
        <div>
          {availability && (
            <div className="mb-space-md">
              <Badge>{availability}</Badge>
            </div>
          )}
          <SectionHeading
            id="say-hello"
            title={text.title}
            description={text.description}
          />
        </div>
        <div className="flex flex-wrap gap-space-sm">
          <ButtonLink href={addLocale("/contact", locale)}>
            {text.sayHello}
            <Mail aria-hidden="true" className="size-4" />
          </ButtonLink>
          <ButtonLink href={addLocale("/about", locale)} variant="secondary">
            {text.readBio}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
