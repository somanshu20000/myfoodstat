import { Suspense, lazy } from 'react';

const FoodMap = lazy(() => import('../components/FoodMap'));

export default function FoodMapPage() {
  return (
    <div className="h-screen bg-zinc-950 flex flex-col">
      {/* Header bar */}
      <div className="border-b border-zinc-800 px-6 py-3 flex items-center gap-4 flex-shrink-0">
        <div className="text-[10px] tracking-[0.3em] text-amber-400 uppercase font-bold">
          ◎ Food Intelligence Map
        </div>
        <div className="text-zinc-700 text-xs font-mono">
          Real-time vendor network · India
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <Suspense
          fallback={
            <div className="absolute inset-0 bg-zinc-950 flex items-center justify-center">
              <span className="text-zinc-600 text-sm tracking-widest uppercase animate-pulse">
                Loading map...
              </span>
            </div>
          }
        >
          <FoodMap />
        </Suspense>
      </div>
    </div>
  );
}
