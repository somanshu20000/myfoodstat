import { useEffect, useState } from 'react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from 'recharts';
import { Dish, FoodTest } from '../types';
import { testsApi } from '../lib/api';

interface Props {
  dish: Dish | null;
  onClose: () => void;
}

const MACRO_COLORS = ['#3b82f6', '#f59e0b', '#ef4444', '#10b981'];

function TestBadge({ result }: { result: string }) {
  const map: Record<string, string> = {
    PASS: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/30',
    FAIL: 'bg-red-400/10 text-red-400 border-red-400/30',
    PENDING: 'bg-zinc-400/10 text-zinc-400 border-zinc-400/30',
  };
  return (
    <span className={`border text-[10px] font-bold tracking-widest px-2 py-0.5 ${map[result] || map.PENDING}`}>
      {result}
    </span>
  );
}

export default function AutopsyReportModal({ dish, onClose }: Props) {
  const [tests, setTests] = useState<FoodTest[]>([]);
  const [loadingTests, setLoadingTests] = useState(false);

  useEffect(() => {
    if (!dish) return;
    setLoadingTests(true);
    testsApi.byDish(dish.id)
      .then((r) => setTests(r.data.data))
      .catch(() => setTests([]))
      .finally(() => setLoadingTests(false));
  }, [dish]);

  if (!dish) return null;

  const macros = [
    { name: 'Protein', value: dish.protein ?? 0, color: '#3b82f6' },
    { name: 'Carbs', value: dish.carbs ?? 0, color: '#f59e0b' },
    { name: 'Fat', value: dish.fat ?? 0, color: '#ef4444' },
    { name: 'Fiber', value: dish.fiber ?? 0, color: '#10b981' },
  ].filter((m) => m.value > 0);

  const radarData = macros.map((m) => ({ subject: m.name, value: m.value }));

  const passCount = tests.filter((t) => t.result === 'PASS').length;
  const failCount = tests.filter((t) => t.result === 'FAIL').length;
  const safetyScore = tests.length > 0 ? Math.round((passCount / tests.length) * 100) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950 border border-zinc-700 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-zinc-800 p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[10px] tracking-[0.3em] text-amber-400 font-bold uppercase mb-2">
                ⚗ Food Autopsy Report
              </div>
              <h2 className="text-2xl font-black text-white font-mono uppercase">{dish.name}</h2>
              {dish.vendor && (
                <p className="text-zinc-400 text-sm mt-1">
                  {dish.vendor.name} · {dish.vendor.city}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-zinc-500 hover:text-white transition-colors text-2xl font-bold ml-4"
            >
              ×
            </button>
          </div>

          {/* Report ID */}
          <div className="mt-3 text-[10px] text-zinc-600 font-mono">
            REPORT ID: MFS-{dish.id.slice(-8).toUpperCase()} · {new Date(dish.createdAt).toLocaleDateString('en-IN')}
          </div>
        </div>

        <div className="p-6 grid gap-6">
          {/* Nutrition Overview */}
          <section>
            <h3 className="text-[11px] tracking-[0.25em] text-zinc-500 uppercase font-bold mb-4 flex items-center gap-2">
              <span className="w-4 h-px bg-zinc-700 inline-block" />
              Nutritional Composition
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Calories + macros */}
              <div>
                {dish.calories && (
                  <div className="bg-zinc-900 border border-zinc-800 p-4 mb-3 text-center">
                    <div className="text-4xl font-black font-mono text-amber-400">{dish.calories}</div>
                    <div className="text-[10px] tracking-widest text-zinc-500 uppercase">kcal / serving</div>
                  </div>
                )}
                <div className="space-y-2">
                  {macros.map((m) => (
                    <div key={m.name} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-sm" style={{ background: m.color }} />
                      <span className="text-zinc-400 text-xs w-12">{m.name}</span>
                      <div className="flex-1 bg-zinc-800 h-1.5">
                        <div
                          className="h-full"
                          style={{
                            width: `${Math.min((m.value / 60) * 100, 100)}%`,
                            background: m.color,
                          }}
                        />
                      </div>
                      <span className="text-white font-mono text-xs w-10 text-right">{m.value}g</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Radar chart */}
              {radarData.length > 0 && (
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#3f3f46" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 10 }} />
                      <PolarRadiusAxis tick={false} axisLine={false} />
                      <Radar dataKey="value" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.15} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </section>

          {/* Ingredients */}
          {dish.ingredients.length > 0 && (
            <section>
              <h3 className="text-[11px] tracking-[0.25em] text-zinc-500 uppercase font-bold mb-3 flex items-center gap-2">
                <span className="w-4 h-px bg-zinc-700 inline-block" />
                Declared Ingredients
              </h3>
              <div className="flex flex-wrap gap-2">
                {dish.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="text-xs border border-zinc-700 text-zinc-400 px-2 py-1 font-mono"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Safety Tests */}
          <section>
            <h3 className="text-[11px] tracking-[0.25em] text-zinc-500 uppercase font-bold mb-3 flex items-center gap-2">
              <span className="w-4 h-px bg-zinc-700 inline-block" />
              Authenticity Tests
            </h3>

            {safetyScore !== null && (
              <div className="flex items-center gap-4 mb-4">
                <div
                  className={`text-3xl font-black font-mono ${
                    safetyScore >= 70 ? 'text-emerald-400' : safetyScore >= 40 ? 'text-amber-400' : 'text-red-400'
                  }`}
                >
                  {safetyScore}%
                </div>
                <div>
                  <div className="text-white text-sm font-bold">Safety Score</div>
                  <div className="text-zinc-500 text-xs">{passCount} passed · {failCount} failed · {tests.length} total</div>
                </div>
                {tests.length > 0 && (
                  <div className="ml-auto w-24 h-24">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={[{ value: passCount }, { value: failCount }]} dataKey="value" innerRadius={25} outerRadius={40}>
                          <Cell fill="#10b981" />
                          <Cell fill="#ef4444" />
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            )}

            {loadingTests && <p className="text-zinc-600 text-sm">Loading test records...</p>}

            {!loadingTests && tests.length === 0 && (
              <div className="border border-dashed border-zinc-800 p-4 text-center">
                <p className="text-zinc-600 text-sm">No food tests recorded yet.</p>
                <p className="text-zinc-700 text-xs mt-1">Be the first to contribute a test report.</p>
              </div>
            )}

            <div className="space-y-3">
              {tests.map((test) => (
                <div key={test.id} className="bg-zinc-900 border border-zinc-800 p-3 flex items-start gap-3">
                  <TestBadge result={test.result} />
                  <div className="flex-1">
                    <div className="text-white text-sm font-mono font-bold">{test.testType}</div>
                    {test.notes && <p className="text-zinc-500 text-xs mt-1">{test.notes}</p>}
                    <div className="text-zinc-700 text-[10px] mt-1">
                      by @{test.user?.username} · {new Date(test.createdAt).toLocaleDateString('en-IN')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
