"use client";

import { QUICK_CHIPS, type QuickChip } from "@/lib/constants";

interface Props {
  onSelect: (chip: QuickChip) => void;
  disabled: boolean;
}

export function QuickChips({ onSelect, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {QUICK_CHIPS.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={() => onSelect(chip)}
          disabled={disabled}
          className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 transition hover:border-brand-300 hover:bg-brand-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}
