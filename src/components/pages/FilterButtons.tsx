import { joinClasses } from "@/lib/joinClasses";

type FilterOption = { value: string; label: string };

type FilterButtonsProps = {
  /** Names the group, e.g. "Category". */
  label: string;
  /** Text of the first button, which removes this filter. */
  allLabel: string;
  options: FilterOption[];
  /** Empty when nothing is selected. */
  selected: string;
  onSelect: (value: string) => void;
};

/** A row of buttons where one is always selected. */
export function FilterButtons({
  label,
  allLabel,
  options,
  selected,
  onSelect,
}: FilterButtonsProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-2"
    >
      <span
        aria-hidden="true"
        className="mr-space-xs font-mono text-code-lg text-accent"
      >
        {label}
      </span>
      {[{ value: "", label: allLabel }, ...options].map((option) => {
        const isSelected = option.value === selected;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(option.value)}
            className={joinClasses(
              "rounded-full border px-4 py-2 font-mono text-code-lg transition",
              isSelected
                ? "border-transparent bg-accent text-on-accent"
                : "border-border-control bg-surface text-text enabled-hover:bg-surface-strong",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
