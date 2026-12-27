import Link from "next/link";
import { interfaceText } from "@/content/interface";
import { profile } from "@/content/profile";
import { getNavigation } from "@/lib/getNavigation";
import { addLocale, localize, type Locale } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import { NavigationLinks } from "./NavigationLinks";
import { ThemeSwitch } from "./ThemeSwitch";

export function Header({ locale }: { locale: Locale }) {
  const links = getNavigation(locale);
  const text = localize(interfaceText.header, locale);

  return (
    <header className="relative top-0 z-10 border-b glass print:hidden tall-screen:sticky">
      <div className="page-container flex h-(--header-height) items-center justify-between gap-space-md">
        <Link
          href={addLocale("/", locale)}
          className="rounded-sm font-display text-headline-sm"
        >
          {profile.name}
        </Link>
        <nav aria-label={text.navigation} className="ml-auto hidden lg:block">
          <NavigationLinks
            links={links}
            listClassName="flex gap-1"
            linkClassName="px-4 py-2 text-button"
          />
        </nav>
        <div className="flex items-center">
          <div className="hidden lg:block">
            <LanguageSwitch currentLocale={locale} label={text.language} />
          </div>
          <ThemeSwitch label={text.darkTheme} />
          <MobileMenu
            links={links}
            label={text.menu}
            navigationLabel={text.navigation}
          >
            <div className="page-container border-t py-space-md">
              <LanguageSwitch currentLocale={locale} label={text.language} />
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
