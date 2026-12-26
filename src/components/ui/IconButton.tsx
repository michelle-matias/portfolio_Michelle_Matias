import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { joinClasses } from "@/lib/joinClasses";

type IconButtonProps = Omit<
  ComponentProps<"button">,
  "children" | "aria-label"
> & {
  icon: LucideIcon;
  /** Says what the button does. Read aloud by screen readers. */
  label: string;
};

export function IconButton({
  icon: Icon,
  label,
  type = "button",
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={joinClasses(
        "inline-flex size-11 items-center justify-center rounded-full text-accent transition enabled-hover:bg-surface-strong",
        className,
      )}
      {...props}
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  );
}
