import Image, { type ImageProps } from "next/image";
import { joinClasses } from "@/lib/joinClasses";

type ArchedImageProps = Omit<ImageProps, "className" | "fill"> & {
  /** Sizes the frame, e.g. `aspect-4/5`. The image is cropped to fit. */
  className?: string;
  /** Keeps the image clear of the curve. Use for screenshots with text. */
  inset?: boolean;
};

export function ArchedImage({
  alt,
  className,
  inset = false,
  ...props
}: ArchedImageProps) {
  return (
    <div
      className={joinClasses(
        "arch bg-surface-strong shadow-card",
        inset && "px-space-md pt-space-lg",
        className,
      )}
    >
      <Image
        alt={alt}
        className={joinClasses(
          "size-full object-cover",
          inset &&
            "origin-bottom rounded-t-sm object-top transition group-hover:scale-102",
        )}
        {...props}
      />
    </div>
  );
}
