"use client";

import type { SortOption } from "@/lib/types";

interface Props {
  value: SortOption;
  onChange: (next: SortOption) => void;
  disabled: boolean;
}

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: "best_match", label: "Best Match" },
  { value: "most_recent", label: "Most Recent" },
  { value: "highest_salary", label: "Highest Salary" },
];

export function SortDropdown({ value, onChange, disabled }: Props) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-700">
      <span className="font-medium">Sort by</span>
      <select
        className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 disabled:opacity-60"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        disabled={disabled}
      >
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}
