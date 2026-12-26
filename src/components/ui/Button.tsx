import Link from "next/link";
import type { ComponentProps } from "react";
import { joinClasses } from "@/lib/joinClasses";

type ButtonVariant = "primary" | "secondary";

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-center font-sans text-button transition";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-accent text-on-accent enabled-hover:bg-accent-hover enabled-hover:shadow-button",
  secondary:
    "border-decorative bg-surface-soft text-accent enabled-hover:bg-surface-strong",
};

function buttonClasses(variant: ButtonVariant, className?: string) {
  return joinClasses(baseClasses, variantClasses[variant], className);
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

/** Use for actions on the page. For navigation, use `ButtonLink`. */
export function Button({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, className)}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
};

/** Looks like a button and navigates like a link. */
export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}
