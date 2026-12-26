import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { StatusPage } from "@/components/pages/StatusPage";
import { profile } from "@/content/profile";
import { statusPageText } from "@/content/pages/status";
import { defaultLocale, localize } from "@/lib/i18n";

export const metadata: Metadata = {
  title: `${localize(statusPageText.notFound.title, defaultLocale)} | ${profile.name}`,
};

/**
 * For addresses that the proxy leaves without a language, such as a file that
 * does not exist. Every other unknown address uses `[locale]/not-found.tsx`.
 */
export default function GlobalNotFound() {
  return (
    <SiteDocument locale={defaultLocale}>
      <StatusPage status="notFound" />
    </SiteDocument>
  );
}
