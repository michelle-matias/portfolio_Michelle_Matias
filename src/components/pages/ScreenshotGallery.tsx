"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import type { Localized } from "@/lib/i18n";
import type { ProjectImage } from "@/types/content";

type Screenshot = Localized<ProjectImage>;

type ScreenshotGalleryProps = {
  screenshots: Screenshot[];
  /** Read before the description of each image. */
  enlargeLabel: string;
  closeLabel: string;
};

/** A grid of screenshots. Each one opens enlarged in a native dialog. */
export function ScreenshotGallery({
  screenshots,
  enlargeLabel,
  closeLabel,
}: ScreenshotGalleryProps) {
  const [selected, setSelected] = useState<Screenshot>();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
  }, [selected]);

  function handleClose() {
    setSelected(undefined);
    // Browsers do this too, except Safari after a click.
    openerRef.current?.focus();
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-gutter md:grid-cols-2">
        {screenshots.map((screenshot) => (
          <li key={screenshot.src}>
            <figure>
              <button
                type="button"
                onClick={(event) => {
                  openerRef.current = event.currentTarget;
                  setSelected(screenshot);
                }}
                className="block w-full overflow-hidden rounded-md border bg-surface-soft shadow-card transition enabled-hover:shadow-raised"
              >
                <span className="sr-only">{enlargeLabel}: </span>
                <Image
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={screenshot.width}
                  height={screenshot.height}
                  sizes="(min-width: 48rem) 28rem, 100vw"
                  className="aspect-4/3 w-full object-cover object-top"
                />
              </button>
              {screenshot.caption && (
                <figcaption className="mt-space-sm text-text-muted">
                  {screenshot.caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      {selected && (
        <dialog
          ref={dialogRef}
          aria-label={selected.alt}
          onClose={handleClose}
          onClick={(event) => {
            // The dialog has no padding, so only the backdrop hits it directly.
            if (event.target === event.currentTarget) {
              event.currentTarget.close();
            }
          }}
          className="m-auto max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] enter overflow-hidden rounded-md bg-surface text-text shadow-raised backdrop:bg-surface-inverse/80"
        >
          <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
            <div className="flex items-center justify-between gap-space-md p-space-xs pl-space-md">
              <p>{selected.caption}</p>
              <IconButton
                icon={X}
                label={closeLabel}
                className="shrink-0"
                onClick={() => dialogRef.current?.close()}
              />
            </div>
            <Image
              src={selected.src}
              alt={selected.alt}
              width={selected.width}
              height={selected.height}
              sizes="100vw"
              className="h-auto min-h-0 w-auto max-w-full object-contain"
            />
          </div>
        </dialog>
      )}
    </>
  );
}
