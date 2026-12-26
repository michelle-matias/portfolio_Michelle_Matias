import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { profile } from "@/content/profile";
import { getPageText } from "@/lib/getPageText";
import { languageTags, locales } from "@/lib/i18n";
import { themeScript } from "@/lib/theme";
import "../globals.css";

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

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { text } = await getPageText(params);
  return {
    title: { default: text.siteTitle, template: `%s | ${profile.name}` },
    description: text.siteDescription,
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await getPageText(params);

  return (
    <html
      lang={languageTags[locale]}
      // The theme script changes this element before React starts.
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <SiteShell locale={locale}>{children}</SiteShell>
      </body>
    </html>
  );
}
