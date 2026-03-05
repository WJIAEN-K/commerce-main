"use client";

import { useLocale } from "components/providers/locale-provider";
import type { Locale } from "lib/i18n";
import clsx from "clsx";

const options: { value: Locale; label: string }[] = [
  { value: "zh", label: "中文" },
  { value: "en", label: "EN" },
];

export function LocaleSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="flex rounded-lg border border-slate-200 bg-slate-50/80 p-0.5 dark:border-slate-700 dark:bg-slate-800/80"
      role="group"
      aria-label="Switch language"
    >
      {options.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => setLocale(value)}
          className={clsx(
            "min-h-[44px] min-w-[44px] rounded-md px-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2",
            locale === value
              ? "bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          )}
          aria-pressed={locale === value}
          aria-label={value === "zh" ? "中文" : "English"}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
