type PagePlaceholderProps = {
  title: string;
  description: string;
};

/**
 * Temporary content used to verify routing during project initialisation.
 * Remove it as each page is implemented in its own issue.
 */
export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <main className="page-container page-section">
      <h1>{title}</h1>
      <p className="mt-space-md text-body-lg text-text-muted">{description}</p>
    </main>
  );
}
