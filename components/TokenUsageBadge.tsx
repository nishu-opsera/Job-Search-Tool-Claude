"use client";

import { useState } from "react";
import type { TokenUsage } from "@/lib/types";

interface Props {
  usage: TokenUsage | null;
}

const fmt = (n: number) => n.toLocaleString();

export function TokenUsageBadge({ usage }: Props) {
  const [open, setOpen] = useState(false);
  if (!usage) return null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm hover:border-slate-300"
        title="Click for token usage details"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12c0 1-1 2-2 2h-1l-3 3v-3H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
        </svg>
        {fmt(usage.totalTokens)} tokens · ${usage.estimatedCostUsd.toFixed(4)}
      </button>

      {open && (
        <div className="absolute right-0 z-10 mt-2 w-72 rounded-lg border border-slate-200 bg-white p-4 text-sm shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <h4 className="font-semibold text-slate-900">Token usage</h4>
            <span className="text-xs text-slate-500">{usage.model}</span>
          </div>
          <dl className="space-y-1 text-xs">
            <div className="flex justify-between"><dt className="text-slate-600">Input</dt><dd className="font-medium">{fmt(usage.inputTokens)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Output</dt><dd className="font-medium">{fmt(usage.outputTokens)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Cache write</dt><dd className="font-medium">{fmt(usage.cacheCreationInputTokens)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Cache read</dt><dd className="font-medium">{fmt(usage.cacheReadInputTokens)}</dd></div>
            <div className="mt-2 flex justify-between border-t border-slate-100 pt-2">
              <dt className="font-semibold text-slate-700">Total tokens</dt>
              <dd className="font-semibold">{fmt(usage.totalTokens)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-semibold text-slate-700">Estimated cost</dt>
              <dd className="font-semibold">${usage.estimatedCostUsd.toFixed(6)}</dd>
            </div>
          </dl>
          <p className="mt-2 text-[10px] leading-snug text-slate-500">
            Cost is estimated using public per-million-token pricing; consult your Anthropic Console for the authoritative number.
          </p>
        </div>
      )}
    </div>
  );
}
