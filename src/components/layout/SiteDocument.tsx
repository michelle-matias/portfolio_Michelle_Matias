import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { languageTags, type Locale } from "@/lib/i18n";
import { themeScript } from "@/lib/theme";
import "@/app/globals.css";
import { SiteShell } from "./SiteShell";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

type SiteDocumentProps = { locale: Locale; children: ReactNode };

/** The whole HTML document: fonts, styles, theme and the site layout. */
export function SiteDocument({ locale, children }: SiteDocumentProps) {
  return (
    <html
      lang={languageTags[locale]}
      // The theme script changes this element before React starts.
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      {/* The rule is meant for the Pages Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <SiteShell locale={locale}>{children}</SiteShell>
      </body>
    </html>
  );
}
