import Link from "next/link";
import { profile } from "@/content/profile";
import { MobileMenu } from "./MobileMenu";
import { NavigationLinks } from "./NavigationLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b glass">
      <div className="page-container flex h-(--header-height) items-center justify-between gap-space-md">
        <Link href="/" className="rounded-sm font-display text-headline-sm">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <NavigationLinks
            listClassName="flex gap-1"
            linkClassName="px-4 py-2 text-button"
          />
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
