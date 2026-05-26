export function SkeletonCard() {
  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="shimmer h-4 w-3/4 rounded" />
          <div className="shimmer h-3 w-1/2 rounded" />
        </div>
        <div className="shimmer h-6 w-20 rounded-full" />
      </div>
      <div className="mt-3 flex gap-1.5">
        <div className="shimmer h-5 w-14 rounded-full" />
        <div className="shimmer h-5 w-16 rounded-full" />
        <div className="shimmer h-5 w-20 rounded-full" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="shimmer h-3 w-full rounded" />
        <div className="shimmer h-3 w-11/12 rounded" />
        <div className="shimmer h-3 w-2/3 rounded" />
      </div>
      <div className="mt-4 flex gap-1.5">
        <div className="shimmer h-5 w-12 rounded" />
        <div className="shimmer h-5 w-14 rounded" />
        <div className="shimmer h-5 w-10 rounded" />
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
        <div className="shimmer h-3 w-1/3 rounded" />
        <div className="shimmer h-7 w-16 rounded" />
      </div>
    </div>
  );
}
