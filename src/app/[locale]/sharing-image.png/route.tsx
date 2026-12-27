import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { getPageText } from "@/lib/getPageText";
import { localize, locales } from "@/lib/i18n";
import { sharingImageSize } from "@/lib/getPageMetadata";
import { sharingImageColours as colours } from "@/styles/sharingImageColours";

/** Drawn once per language when the site is built. */
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function readFont(file: string) {
  return readFile(join(process.cwd(), "src/assets/fonts", file));
}

/** The picture of a shared link. It cannot use the classes of the site. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/sharing-image.png">,
) {
  const { locale } = await getPageText(params);
  const { name, title, availability } = localize(profile, locale);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        color: colours.text,
        backgroundColor: colours.canvas,
        backgroundImage: `linear-gradient(135deg, ${colours.canvas} 45%, ${colours.surfaceStrong})`,
        fontFamily: "Inter",
      }}
    >
      <div style={{ width: 96, height: 6, backgroundColor: colours.accent }} />
      <div
        style={{
          marginTop: 40,
          fontFamily: "Playfair Display",
          fontSize: 104,
          lineHeight: 1.1,
        }}
      >
        {name}
      </div>
      <div style={{ marginTop: 24, fontSize: 40, color: colours.accent }}>
        {title}
      </div>
      {availability && (
        <div style={{ marginTop: 16, fontSize: 30, color: colours.textMuted }}>
          {availability}
        </div>
      )}
    </div>,
    {
      ...sharingImageSize,
      fonts: [
        {
          name: "Playfair Display",
          data: await readFont("playfair-display-latin-500-normal.woff"),
          weight: 500,
        },
        {
          name: "Inter",
          data: await readFont("inter-latin-400-normal.woff"),
          weight: 400,
        },
      ],
    },
  );
}
