"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/navigation";
import { isCurrentSection } from "@/lib/isCurrentSection";
import { joinClasses } from "@/lib/joinClasses";

type NavigationLinksProps = {
  listClassName: string;
  linkClassName: string;
  onNavigate?: () => void;
};

/** The main links, with the current one marked visually and for screen readers. */
export function NavigationLinks({
  listClassName,
  linkClassName,
  onNavigate,
}: NavigationLinksProps) {
  const pathname = usePathname();

  return (
    <ul className={listClassName}>
      {navigation.map(({ label, href }) => {
        const isCurrent = isCurrentSection(href, pathname);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={
                isCurrent ? (pathname === href ? "page" : "true") : undefined
              }
              className={joinClasses(
                "block rounded-full transition",
                isCurrent
                  ? "bg-surface-strong text-text"
                  : "text-text-muted enabled-hover:bg-surface-soft enabled-hover:text-text",
                linkClassName,
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
