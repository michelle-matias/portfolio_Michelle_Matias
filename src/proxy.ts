import { NextResponse, type NextRequest } from "next/server";
import { addLocale, getPreferredLocale, isLocale } from "@/lib/i18n";

/** Sends addresses without a language to the visitor's preferred one. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLocale(pathname.split("/")[1])) return;

  const url = request.nextUrl.clone();
  url.pathname = addLocale(
    pathname,
    getPreferredLocale(request.headers.get("accept-language")),
  );
  return NextResponse.redirect(url, {
    headers: { Vary: "Accept-Language" },
  });
}

export const config = {
  // Everything except Next.js internals and files, which have an extension.
  matcher: "/((?!_next/|.*\\.).*)",
};
