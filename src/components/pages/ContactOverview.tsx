import { ArrowUpRight, Mail } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactPageText } from "@/content/pages/contact";
import { contactFormText } from "@/content/pages/contactForm";
import { profile as siteProfile } from "@/content/profile";
import { localize, type Locale } from "@/lib/i18n";
import type { Profile } from "@/types/content";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";

type ContactOverviewProps = { locale: Locale; profile?: Profile };

/** Shows only the contact details that the owner has provided. */
export function ContactOverview({
  locale,
  profile = siteProfile,
}: ContactOverviewProps) {
  const text = localize(contactPageText, locale);
  const { availability } = localize(profile, locale);
  const { email, github, linkedin } = profile.links;
  const profiles = [
    { name: "GitHub", href: github, description: text.profiles.GitHub },
    { name: "LinkedIn", href: linkedin, description: text.profiles.LinkedIn },
  ].filter(({ href }) => href);

  return (
    <div className="page-container grid grid-cols-1 items-start gap-space-xl page-section lg:grid-cols-2">
      <div className="space-y-space-lg">
        <SectionHeading
          level={1}
          label={text.label}
          title={text.title}
          description={text.introduction}
        />
        {availability && <Badge>{availability}</Badge>}
        {email && (
          <section
            aria-labelledby="email-address"
            className="rounded-lg border bg-panel p-space-md shadow-card md:p-space-lg"
          >
            <h2
              id="email-address"
              className="flex items-center gap-space-sm font-mono text-code-lg text-accent"
            >
              <Mail aria-hidden="true" className="size-5" />
              {text.emailTitle}
            </h2>
            <p className="my-space-md">
              <a
                href={`mailto:${email}`}
                className="font-display text-headline-sm wrap-anywhere underline decoration-decorative underline-offset-4 enabled-hover:decoration-current"
              >
                {email}
              </a>
            </p>
            <CopyEmailButton
              email={email}
              label={text.copy}
              copiedLabel={text.copied}
              failedLabel={text.copyFailed}
            />
          </section>
        )}

        {profiles.length > 0 && (
          <section aria-labelledby="profiles">
            <h2
              id="profiles"
              className="mb-space-md font-mono text-code-lg text-accent"
            >
              {text.profilesTitle}
            </h2>
            <ul className="grid grid-cols-1 gap-gutter md:grid-cols-2">
              {profiles.map(({ name, href, description }) => (
                <Card as="li" key={name} interactive className="relative">
                  <a
                    href={href}
                    className="flex items-center justify-between gap-space-sm font-display text-headline-sm after:absolute after:inset-0 after:rounded-md"
                  >
                    {name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 text-accent"
                    />
                  </a>
                  <p className="mt-space-xs text-text-muted">{description}</p>
                </Card>
              ))}
            </ul>
          </section>
        )}
      </div>

      {email && (
        <ContactForm text={localize(contactFormText, locale)} email={email} />
      )}
    </div>
  );
}
