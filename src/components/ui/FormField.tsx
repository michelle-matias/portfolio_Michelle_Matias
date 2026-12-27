import { CircleAlert } from "lucide-react";
import type { ComponentProps, Ref } from "react";
import { joinClasses } from "@/lib/joinClasses";

type FormFieldProps = {
  /** Also the name of the field in the form. */
  id: string;
  label: string;
  error?: string;
  /** Shows a larger field for longer text. */
  multiline?: boolean;
  /** Only for a field of one line. */
  ref?: Ref<HTMLInputElement>;
} & Pick<
  ComponentProps<"input">,
  "type" | "autoComplete" | "defaultValue" | "maxLength"
>;

/** A required text field with its label and error. */
export function FormField({
  id,
  label,
  error,
  multiline = false,
  type = "text",
  ref,
  ...props
}: FormFieldProps) {
  const errorId = `${id}-error`;
  const fieldProps = {
    ...props,
    id,
    name: id,
    required: true,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    className: joinClasses(
      "w-full border bg-canvas text-body-lg",
      multiline ? "rounded-md px-5 py-4" : "rounded-full px-5 py-3",
      error ? "border-error" : "border-border-control",
    ),
  };

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-space-xs block font-mono text-code-lg text-accent"
      >
        {label}
      </label>
      {multiline ? (
        <textarea rows={6} {...fieldProps} />
      ) : (
        <input ref={ref} type={type} {...fieldProps} />
      )}
      {error && (
        <p
          id={errorId}
          className="mt-space-xs flex items-start gap-2 text-error"
        >
          <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
