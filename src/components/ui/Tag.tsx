import type { ReactNode } from "react";

/** Small pill for a technology or another short detail. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-decorative/40 bg-surface-soft px-3 py-1 font-mono text-code-sm text-text">
      {children}
    </span>
  );
}

type TagListProps = {
  /** Describes the list to screen readers, e.g. "Technologies". */
  label: string;
  tags: string[];
};

/** Renders nothing when there are no tags. */
export function TagList({ label, tags }: TagListProps) {
  if (tags.length === 0) return null;

  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}
