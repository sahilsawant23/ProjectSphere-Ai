export function AnalyzerSkeleton() {
  return (
    <div className="space-y-6">
      <SkeletonRow height="h-7" width="w-64" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><SkeletonBox height="h-64" /></div>
        <SkeletonBox height="h-64" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SkeletonBox height="h-80" />
        <SkeletonBox height="h-80" />
      </div>
      <SkeletonBox height="h-72" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonBox key={i} height="h-40" />)}
      </div>
    </div>
  );
}

function SkeletonBox({ height }: { height: string }) {
  return <div className={`${height} rounded-2xl bg-app-surface border border-app-border overflow-hidden relative`}>
    <div className="absolute inset-0 shimmer" />
  </div>;
}

function SkeletonRow({ height, width }: { height: string; width: string }) {
  return <div className={`${height} ${width} rounded-lg bg-app-surface border border-app-border relative overflow-hidden`}>
    <div className="absolute inset-0 shimmer" />
  </div>;
}
