import type { Metadata } from "next";
import { StatusPage } from "@/components/pages/StatusPage";

/** The language is not known here, so the title is the same in each one. */
export const metadata: Metadata = { title: "404" };

export default function NotFound() {
  return <StatusPage status="notFound" />;
}
