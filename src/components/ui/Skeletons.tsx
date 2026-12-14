import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse bg-sand/70", className)} />;
}

/** Squelette des pages de détail (bannière + contenu). */
export function DetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Chargement">
      <div className="flex min-h-[62svh] items-end bg-espresso">
        <div className="container-site space-y-6 pt-36 pb-16">
          <div className="h-3 w-40 animate-pulse bg-ivory/15" />
          <div className="h-14 w-3/4 max-w-2xl animate-pulse bg-ivory/15" />
          <div className="h-4 w-1/2 max-w-lg animate-pulse bg-ivory/10" />
        </div>
      </div>
      <div className="container-site grid gap-10 py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className={cn("h-4", i % 3 === 2 ? "w-2/3" : "w-full")} />
          ))}
        </div>
        <Skeleton className="h-72 lg:col-span-4 lg:col-start-9" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Chargement">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="aspect-[4/3] w-full" />
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-6 w-3/4" />
        </div>
      ))}
    </div>
  );
}
