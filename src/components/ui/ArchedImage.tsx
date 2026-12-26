import Image, { type ImageProps } from "next/image";
import { joinClasses } from "@/lib/joinClasses";

type ArchedImageProps = Omit<ImageProps, "className" | "fill"> & {
  /** Sizes the frame, e.g. `aspect-4/5`. The image is cropped to fit. */
  className?: string;
};

export function ArchedImage({ alt, className, ...props }: ArchedImageProps) {
  return (
    <div
      className={joinClasses("arch bg-surface-strong shadow-card", className)}
    >
      <Image alt={alt} className="size-full object-cover" {...props} />
    </div>
  );
}
