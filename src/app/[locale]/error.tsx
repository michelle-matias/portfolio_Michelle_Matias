"use client";

import { StatusPage } from "@/components/pages/StatusPage";

type ErrorPageProps = { error: unknown; retry: () => void };

/** Never shows `error`: its message could contain technical details. */
export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <div role="alert">
      <StatusPage status="error" onRetry={retry} />
    </div>
  );
}
