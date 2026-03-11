import { useEffect, useState } from 'react';
import { vendorsApi } from '../lib/api';
import { VendorDashboard as VDash } from '../types';
import { FoodBarChart, FoodLineChart, FoodPieChart } from './DataCharts';

interface Props {
  vendorId: string;
}

export default function VendorDashboard({ vendorId }: Props) {
  const [data, setData] = useState<VDash | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    vendorsApi.dashboard(vendorId)
      .then((r) => setData(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [vendorId]);

  if (loading) {
    return (
      <div className="text-zinc-600 text-sm text-center py-12 tracking-widest uppercase animate-pulse">
        <span className="text-amber-400 font-mono text-xs tracking-[0.3em] uppercase">
          LOADING...
        </span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-[10px] tracking-widest uppercase text-zinc-500 py-8 text-center">
        NO DATA AVAILABLE
      </div>
    );
  }

  const dishRatingData = data.dishes.map((d) => ({
    name: d.name.slice(0, 12),
    value: d._count?.reports || 0,
  }));

  const ratingTrendData = data.reports.slice(0, 10).reverse().map((r, i) => ({
    name: `#${i + 1}`,
    value: r.rating,
  }));

  const testPieData = data.testStats.map((t) => ({
    name: t.result,
    value: t._count,
    color: t.result === 'PASS' ? '#10b981' : t.result === 'FAIL' ? '#ef4444' : '#71717a',
  }));

  return (
    <div className="space-y-6">
      {/* Header stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Transparency Score', value: `${Math.round(data.vendor.transparencyScore)}`, unit: '/100', color: 'text-amber-400' },
          { label: 'Avg Rating', value: data.avgRating.toFixed(1), unit: '/5', color: 'text-blue-400' },
          { label: 'Total Dishes', value: data.dishes.length, unit: '', color: 'text-emerald-400' },
          { label: 'Community Reports', value: data.reports.length, unit: '', color: 'text-purple-400' },
        ].map((stat) => (
          <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-none px-4 py-3">
            <div className="font-mono text-amber-400 text-xl">
              {stat.value}
              {stat.unit && <span className="text-xs text-zinc-600 ml-1">{stat.unit}</span>}
            </div>
            <div className="text-[10px] tracking-widest uppercase text-zinc-500 mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid md:grid-cols-3 gap-4">
        <FoodBarChart data={dishRatingData} title="Reports per Dish" color="#f59e0b" />
        <FoodLineChart data={ratingTrendData} title="Rating Trend" color="#3b82f6" />
        {testPieData.length > 0 && <FoodPieChart data={testPieData} title="Test Results" />}
      </div>

      {/* Top dishes table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-none p-5">
        <div className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold mb-4">Menu Intelligence</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800">
                {['Dish', 'Price', 'Calories', 'Protein', 'Carbs', 'Fat', 'Tests'].map((h) => (
                  <th key={h} className="text-left text-[10px] text-zinc-500 tracking-widest uppercase pb-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.dishes.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center">
                    <span className="text-[10px] tracking-widest uppercase text-zinc-500">
                      NO DATA AVAILABLE
                    </span>
                  </td>
                </tr>
              ) : (
                data.dishes.map((dish, idx) => (
                  <tr
                    key={dish.id}
                    className={`border-b border-zinc-800 ${idx % 2 === 1 ? 'bg-zinc-950' : ''}`}
                  >
                    <td className="py-2 pr-4 font-mono text-white">{dish.name}</td>
                    <td className="py-2 pr-4 font-mono text-amber-400">₹{dish.price ?? '—'}</td>
                    <td className="py-2 pr-4 font-mono text-zinc-300">{dish.calories ?? '—'}</td>
                    <td className="py-2 pr-4 font-mono text-zinc-300">
                      {dish.protein ? `${dish.protein}g` : '—'}
                    </td>
                    <td className="py-2 pr-4 font-mono text-zinc-300">
                      {dish.carbs ? `${dish.carbs}g` : '—'}
                    </td>
                    <td className="py-2 pr-4 font-mono text-zinc-300">
                      {dish.fat ? `${dish.fat}g` : '—'}
                    </td>
                    <td className="py-2 text-zinc-500 font-mono">
                      {dish._count?.foodTests ?? 0}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent observations */}
      {data.recentObservations.length > 0 && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-none p-5">
          <div className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold mb-4">Community Observations</div>
          <div className="space-y-3">
            {data.recentObservations.map((obs) => (
              <div key={obs.id} className="border-l-2 border-zinc-700 pl-3">
                <p className="text-zinc-300 text-sm">{obs.message}</p>
                <div className="text-zinc-600 text-[10px] mt-1">
                  @{obs.user?.username} · {new Date(obs.createdAt).toLocaleDateString('en-IN')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
