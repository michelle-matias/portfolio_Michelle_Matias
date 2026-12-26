import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "404" };

/**
 * Catches every address without a page of its own, so that `not-found.tsx`
 * is shown inside the site layout.
 */
export default function UnknownPage() {
  notFound();
}
