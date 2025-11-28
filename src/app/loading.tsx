/** @format */

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="space-y-12">
      {/* Hero Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="space-y-4">
            <Skeleton className="h-16 w-3/4" />
            <Skeleton className="h-16 w-1/2" />
          </div>
          <Skeleton className="h-24 w-full max-w-lg" />
          <div className="flex gap-4">
            <Skeleton className="h-12 w-40 rounded-full" />
            <Skeleton className="h-12 w-40 rounded-full" />
          </div>
        </div>
        <Skeleton className="h-[500px] w-full rounded-3xl" />
      </div>

      {/* Items Grid Skeleton */}
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-64" />
          </div>
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="h-full border-none shadow-sm">
              <Skeleton className="h-56 w-full rounded-t-xl" />
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-20" />
                </div>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-12 w-full" />
                <div className="flex gap-4 pt-4 border-t border-border">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
