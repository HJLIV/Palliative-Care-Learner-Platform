import { memo } from "react";

function ModuleCardSkeleton() {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl border border-gray-100/80 p-4 sm:p-5 animate-pulse">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-gray-100" />
        <div className="w-8 h-3 rounded bg-gray-100" />
      </div>
      <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
      <div className="h-3 bg-gray-100 rounded w-full mb-1" />
      <div className="h-3 bg-gray-100 rounded w-2/3 mb-3" />
      <div className="w-16 h-5 bg-gray-100 rounded-full" />
    </div>
  );
}

export const ModulesGridSkeleton = memo(function ModulesGridSkeleton() {
  return (
    <div>
      <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-6 sm:mb-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <ModuleCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
});

export const ProgressSkeleton = memo(function ProgressSkeleton() {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm p-5 sm:p-6 border border-gray-100/80 animate-pulse">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-5">
          <div>
            <div className="h-7 bg-gray-100 rounded w-40 mb-2" />
            <div className="h-4 bg-gray-100 rounded w-64" />
          </div>
          <div className="h-10 w-16 bg-gray-100 rounded mt-3 sm:mt-0" />
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2.5 mb-6" />
        <div className="flex items-center gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="w-9 h-9 rounded-full bg-gray-100 flex-shrink-0" />
          ))}
        </div>
      </div>
    </div>
  );
});

export const AdminTableSkeleton = memo(function AdminTableSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 rounded-lg bg-gray-50">
          <div className="w-24 h-5 bg-gray-200 rounded" />
          <div className="w-12 h-5 bg-gray-200 rounded" />
          <div className="w-16 h-5 bg-gray-200 rounded" />
          <div className="flex-1" />
          <div className="w-16 h-8 bg-gray-200 rounded" />
        </div>
      ))}
    </div>
  );
});
