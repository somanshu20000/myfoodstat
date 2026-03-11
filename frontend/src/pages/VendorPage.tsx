import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { vendorsApi } from '../lib/api';
import DishCard from '../components/DishCard';
import AutopsyReportModal from '../components/AutopsyReportModal';
import { Dish, Vendor } from '../types';

export default function VendorPage() {
  const { id } = useParams<{ id: string }>();
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const { data: vendor, isLoading, error } = useQuery({
    queryKey: ['vendor', id],
    queryFn: () => vendorsApi.byId(id!),
    select: (r) => r.data.data as Vendor & { dishes: Dish[]; reports: unknown[]; observations: unknown[] },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-amber-400 font-mono text-xs tracking-[0.3em] uppercase">
          LOADING...
        </div>
      </div>
    );
  }

  if (error || !vendor) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-red-400">Vendor not found.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <AutopsyReportModal dish={selectedDish} onClose={() => setSelectedDish(null)} />

      {/* Vendor Header */}
      <div className="border-b border-zinc-800 bg-zinc-950">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="text-[10px] tracking-widest text-zinc-500 uppercase mb-2">
            VENDOR INTELLIGENCE FILE
          </div>
          <div className="flex items-start gap-6">
            <div className="min-w-[120px]">
              <div className="w-full h-1.5 bg-zinc-800 rounded-none overflow-hidden mb-2">
                <div
                  className={`h-1.5 ${
                    vendor.transparencyScore < 40
                      ? 'bg-red-500'
                      : vendor.transparencyScore < 70
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                  }`}
                  style={{ width: `${Math.max(5, Math.min(100, Math.round(vendor.transparencyScore)))}%` }}
                />
              </div>
              <div className="text-2xl font-black font-mono text-amber-400">
                {Math.round(vendor.transparencyScore)}
              </div>
              <div className="text-[9px] text-zinc-600 uppercase tracking-wider">
                SCORE
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl font-black font-mono uppercase">{vendor.name}</h1>
                {vendor.isVerified && (
                  <span className="text-[10px] text-amber-400 border border-amber-400/40 px-2 py-0.5 font-bold tracking-widest uppercase">
                    VERIFIED
                  </span>
                )}
              </div>
              <p className="text-zinc-500">{vendor.address}, {vendor.city}</p>
              <div className="flex flex-wrap gap-3 mt-3">
                <span className="text-xs text-zinc-400 border border-zinc-700 px-2 py-0.5 uppercase">{vendor.foodType}</span>
                {vendor.phone && <span className="text-xs text-zinc-500">{vendor.phone}</span>}
                {vendor.operatingHours && <span className="text-xs text-zinc-500">{vendor.operatingHours}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Dishes */}
          <div className="md:col-span-2">
            <div className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold mb-4">
              Documented Dishes ({vendor.dishes?.length ?? 0})
            </div>
            {vendor.dishes?.length === 0 ? (
              <div className="border border-dashed border-zinc-800 p-8 text-center text-zinc-600 text-sm">
                <span className="text-[10px] tracking-widest uppercase text-zinc-500">
                  NO DATA AVAILABLE
                </span>
              </div>
            ) : (
              <div className="space-y-3">
                {vendor.dishes?.map((dish: Dish) => (
                  <DishCard key={dish.id} dish={dish} onClick={setSelectedDish} />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Report count */}
            <div className="bg-zinc-900 border border-zinc-800 p-4">
              <div className="text-[10px] tracking-widest text-zinc-500 uppercase mb-3">Community Data</div>
              <div className="space-y-2">
                {[
                  { label: 'Dishes', value: vendor._count?.dishes ?? vendor.dishes?.length },
                  { label: 'Reports', value: vendor._count?.reports ?? vendor.reports?.length },
                  { label: 'Observations', value: vendor._count?.observations ?? vendor.observations?.length },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-zinc-500 text-xs">{item.label}</span>
                    <span className="text-white font-mono font-bold">{item.value ?? 0}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-zinc-900 border border-zinc-800 p-4">
              <div className="text-[10px] tracking-widest text-zinc-500 uppercase mb-2">Coordinates</div>
              <div className="font-mono text-xs text-zinc-400">
                {vendor.latitude.toFixed(4)}°N, {vendor.longitude.toFixed(4)}°E
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
