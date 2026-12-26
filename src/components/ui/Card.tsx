import type { ReactNode } from "react";
import { joinClasses } from "@/lib/joinClasses";

type CardProps = {
  children: ReactNode;
  as?: "div" | "article" | "section" | "li";
  /** Lifts the card on hover. Use only when the card contains a link. */
  interactive?: boolean;
  className?: string;
};

export function Card({
  children,
  as: Element = "div",
  interactive = false,
  className,
}: CardProps) {
  return (
    <Element
      className={joinClasses(
        "rounded-md border bg-surface p-space-md shadow-card md:p-space-lg",
        interactive &&
          "transition focus-within:shadow-raised hover:-translate-y-1 hover:shadow-raised",
        className,
      )}
    >
      {children}
    </Element>
  );
}
