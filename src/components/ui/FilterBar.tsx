"use client";

interface FilterOption<T extends string> {
  id: T;
  label: string;
}

interface FilterBarProps<T extends string> {
  label: string;
  options: FilterOption<T>[];
  active: T;
  onChange: (value: T) => void;
}

export function FilterBar<T extends string>({
  label,
  options,
  active,
  onChange,
}: FilterBarProps<T>) {
  return (
    <div role="toolbar" aria-label={label} className="mb-6 flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option.id === active;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm ${
              isActive
                ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-400"
                : "border-zinc-200 bg-white/80 text-zinc-600 hover:border-indigo-500/50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-indigo-500/50 dark:hover:text-zinc-100"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
