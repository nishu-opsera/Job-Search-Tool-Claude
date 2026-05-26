"use client";

import {
  COUNTRIES,
  EXPERIENCE_LEVELS,
  ROLE_FUNCTIONS,
  WORK_TYPES,
} from "@/lib/constants";

export interface FiltersState {
  title: string;
  roleFunction: string;
  experienceLevel: string;
  skills: string;
  country: string;
  workType: string;
}

interface Props {
  value: FiltersState;
  onChange: (next: FiltersState) => void;
  onSubmit: () => void;
  loading: boolean;
}

const fieldClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600";

export function SearchFilters({ value, onChange, onSubmit, loading }: Props) {
  const update = <K extends keyof FiltersState>(key: K, v: FiltersState[K]) => {
    onChange({ ...value, [key]: v });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor="title">Job Title</label>
          <input
            id="title"
            type="text"
            className={fieldClass}
            placeholder="e.g. Senior Software Engineer"
            value={value.title}
            maxLength={120}
            onChange={(e) => update("title", e.target.value)}
            disabled={loading}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="roleFunction">Role / Function</label>
          <select
            id="roleFunction"
            className={fieldClass}
            value={value.roleFunction}
            onChange={(e) => update("roleFunction", e.target.value)}
            disabled={loading}
          >
            <option value="">Any</option>
            {ROLE_FUNCTIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="experienceLevel">Experience Level</label>
          <select
            id="experienceLevel"
            className={fieldClass}
            value={value.experienceLevel}
            onChange={(e) => update("experienceLevel", e.target.value)}
            disabled={loading}
          >
            <option value="">Any</option>
            {EXPERIENCE_LEVELS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 lg:col-span-1">
          <label className={labelClass} htmlFor="skills">Key Skills</label>
          <input
            id="skills"
            type="text"
            className={fieldClass}
            placeholder="e.g. React, TypeScript, AWS"
            value={value.skills}
            maxLength={300}
            onChange={(e) => update("skills", e.target.value)}
            disabled={loading}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="country">Country</label>
          <select
            id="country"
            className={fieldClass}
            value={value.country}
            onChange={(e) => update("country", e.target.value)}
            disabled={loading}
          >
            <option value="">Any</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="workType">Work Type</label>
          <select
            id="workType"
            className={fieldClass}
            value={value.workType}
            onChange={(e) => update("workType", e.target.value)}
            disabled={loading}
          >
            <option value="">Any</option>
            {WORK_TYPES.map((w) => (
              <option key={w} value={w}>{w}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-60"
          onClick={() =>
            onChange({
              title: "",
              roleFunction: "",
              experienceLevel: "",
              skills: "",
              country: "",
              workType: "",
            })
          }
          disabled={loading}
        >
          Clear
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Searching…" : "Search jobs"}
        </button>
      </div>
    </form>
  );
}
