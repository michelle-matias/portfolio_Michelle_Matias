"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

type CopyEmailButtonProps = {
  email: string;
  label: string;
  /** Shown and announced once the address is copied. */
  copiedLabel: string;
  failedLabel: string;
};

export function CopyEmailButton({
  email,
  label,
  copiedLabel,
  failedLabel,
}: CopyEmailButtonProps) {
  const [result, setResult] = useState<"copied" | "failed">();
  const Icon = result === "copied" ? Check : Copy;

  async function copyEmail() {
    // Removed first, so that a second copy is announced again.
    setResult(undefined);
    try {
      await navigator.clipboard.writeText(email);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-space-sm">
      <Button onClick={copyEmail}>
        <Icon aria-hidden="true" className="size-4" />
        {label}
      </Button>
      <p role="status" className="text-text-muted">
        {result === "copied" && copiedLabel}
        {result === "failed" && failedLabel}
      </p>
    </div>
  );
}
