import type { ReactNode } from "react";

/** Short status with a decorative dot, such as availability. */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-surface-strong px-4 py-1.5 font-mono text-code-sm text-text">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}
