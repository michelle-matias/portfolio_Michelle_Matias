import { ArchedImage } from "@/components/ui/ArchedImage";
import type { Localized } from "@/lib/i18n";
import type { Profile } from "@/types/content";

type PortraitProps = Pick<Localized<Profile>, "name" | "photo">;

/** The owner's photo, or a decorative monogram until there is one. */
export function Portrait({ name, photo }: PortraitProps) {
  if (photo) {
    return (
      <ArchedImage
        {...photo}
        preload
        sizes="(min-width: 28rem) 24rem, 100vw"
        className="aspect-4/5"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex aspect-4/5 items-center justify-center arch border bg-panel shadow-card"
    >
      <span className="font-display text-display text-accent italic">
        {name
          .split(" ")
          .map((word) => word[0])
          .join("")}
      </span>
    </div>
  );
}
