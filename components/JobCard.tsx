"use client";

import type { JobListing } from "@/lib/types";

interface Props {
  job: JobListing;
}

const formatSalary = (s: JobListing["salary"]): string => {
  const fmt = (n: number) => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
    return String(n);
  };
  const periodLabel = s.period === "year" ? "/yr" : s.period === "month" ? "/mo" : "/hr";
  return `${s.currency} ${fmt(s.min)}–${fmt(s.max)}${periodLabel}`;
};

const scoreColor = (score: number): string => {
  if (score >= 95) return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (score >= 90) return "bg-green-100 text-green-800 border-green-200";
  if (score >= 85) return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
};

export function JobCard({ job }: Props) {
  return (
    <article
      className={`relative flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
        job.featured ? "border-brand-300 ring-1 ring-brand-200" : "border-slate-200"
      }`}
    >
      {job.featured && (
        <span className="absolute -top-2 left-5 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white shadow">
          Featured
        </span>
      )}

      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-slate-900">{job.title}</h3>
          <p className="mt-0.5 truncate text-sm text-slate-600">
            {job.company} · {job.location}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${scoreColor(job.matchScore)}`}
          title="Match score"
        >
          {job.matchScore}% match
        </span>
      </header>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
          {job.workType}
        </span>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
          {job.experienceLevel}
        </span>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
          {formatSalary(job.salary)}
        </span>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
          {job.postedRelative}
        </span>
      </div>

      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-700">
        {job.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {job.skills.slice(0, 6).map((skill) => (
          <span
            key={skill}
            className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700"
          >
            {skill}
          </span>
        ))}
      </div>

      <footer className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-xs text-slate-500">
          {job.benefits.length > 0 ? job.benefits.slice(0, 2).join(" · ") : "—"}
        </span>
        <a
          href={job.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
        >
          View
        </a>
      </footer>
    </article>
  );
}
