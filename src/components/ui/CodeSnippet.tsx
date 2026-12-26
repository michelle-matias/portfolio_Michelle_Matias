import { joinClasses } from "@/lib/joinClasses";

type CodeSnippetProps = {
  fileName: string;
  code: string;
  className?: string;
};

/**
 * Decorative code window, hidden from screen readers. Never put information
 * here that is not also available elsewhere on the page.
 */
export function CodeSnippet({ fileName, code, className }: CodeSnippetProps) {
  return (
    <div
      aria-hidden="true"
      className={joinClasses("rounded-md inverse p-space-md", className)}
    >
      <div className="flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-surface-strong" />
        <span className="size-2 rounded-full bg-decorative" />
        <span className="size-2 rounded-full bg-accent" />
        <span className="ml-2 font-mono text-code-sm">{fileName}</span>
      </div>
      <pre className="mt-space-sm font-mono text-code-lg whitespace-pre-wrap">
        <code>{code}</code>
      </pre>
    </div>
  );
}
