"use client";

import type { JobListing } from "@/lib/types";
import { JobCard } from "./JobCard";
import { SkeletonCard } from "./SkeletonCard";
import { JOBS_PER_SEARCH } from "@/lib/constants";

interface Props {
  jobs: JobListing[];
  loading: boolean;
  hasSearched: boolean;
}

export function JobList({ jobs, loading, hasSearched }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: JOBS_PER_SEARCH }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <h3 className="text-base font-semibold text-slate-800">Start your search</h3>
        <p className="mt-1 text-sm text-slate-600">
          Use the filters above or tap a quick-search chip to generate tailored job listings.
        </p>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <h3 className="text-base font-semibold text-slate-800">No results</h3>
        <p className="mt-1 text-sm text-slate-600">Try broadening your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
