import { useEffect, useState } from "react";
import { X, Star } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { MapPin } from "./IndiaMap";

const DISH_DATA: Record<string, {
  dish: string;
  nutrition: { name: string; value: number; unit: string }[];
  ingredients: { name: string; amount: string; quality: string }[];
  tests: { name: string; result: "pass" | "fail" }[];
  rating: number;
}> = {
  Chaat: {
    dish: "Aloo Tikki Chaat",
    nutrition: [
      { name: "Calories", value: 350, unit: "kcal" },
      { name: "Protein", value: 8, unit: "g" },
      { name: "Carbs", value: 52, unit: "g" },
      { name: "Fat", value: 14, unit: "g" },
      { name: "Fiber", value: 4, unit: "g" },
      { name: "Sodium", value: 680, unit: "mg" },
    ],
    ingredients: [
      { name: "Potato", amount: "120g", quality: "Fresh" },
      { name: "Chickpeas", amount: "40g", quality: "Canned" },
      { name: "Tamarind Chutney", amount: "30ml", quality: "Fresh" },
      { name: "Yogurt", amount: "50ml", quality: "Unknown" },
      { name: "Spice Mix", amount: "5g", quality: "Pre-mixed" },
    ],
    tests: [
      { name: "Oil Quality Test", result: "pass" },
      { name: "Spice Purity", result: "pass" },
      { name: "Hygiene Check", result: "fail" },
    ],
    rating: 3.8,
  },
  "Pav Bhaji": {
    dish: "Mumbai Pav Bhaji",
    nutrition: [
      { name: "Calories", value: 450, unit: "kcal" },
      { name: "Protein", value: 12, unit: "g" },
      { name: "Carbs", value: 58, unit: "g" },
      { name: "Fat", value: 22, unit: "g" },
      { name: "Fiber", value: 6, unit: "g" },
      { name: "Sodium", value: 890, unit: "mg" },
    ],
    ingredients: [
      { name: "Mixed Vegetables", amount: "200g", quality: "Fresh" },
      { name: "Butter", amount: "40g", quality: "Branded" },
      { name: "Pav Bread", amount: "100g", quality: "Bakery" },
      { name: "Pav Bhaji Masala", amount: "10g", quality: "Pre-mixed" },
    ],
    tests: [
      { name: "Butter Adulteration", result: "fail" },
      { name: "Vegetable Freshness", result: "pass" },
      { name: "Hygiene Check", result: "fail" },
    ],
    rating: 3.2,
  },
};

const DEFAULT_DATA = {
  dish: "Street Food Item",
  nutrition: [
    { name: "Calories", value: 300, unit: "kcal" },
    { name: "Protein", value: 10, unit: "g" },
    { name: "Carbs", value: 45, unit: "g" },
    { name: "Fat", value: 12, unit: "g" },
    { name: "Fiber", value: 3, unit: "g" },
    { name: "Sodium", value: 500, unit: "mg" },
  ],
  ingredients: [
    { name: "Primary Ingredient", amount: "150g", quality: "Fresh" },
    { name: "Spice Blend", amount: "8g", quality: "Pre-mixed" },
    { name: "Oil", amount: "20ml", quality: "Refined" },
  ],
  tests: [
    { name: "Oil Quality Test", result: "pass" as const },
    { name: "Hygiene Check", result: "pass" as const },
  ],
  rating: 3.5,
};

interface Props {
  vendor: MapPin;
  onClose: () => void;
}

const FoodAutopsyModal = ({ vendor, onClose }: Props) => {
  const [phase, setPhase] = useState<"loading" | "reveal">("loading");
  const [visibleSections, setVisibleSections] = useState(0);
  const data = DISH_DATA[vendor.foodType] || DEFAULT_DATA;

  useEffect(() => {
    const loadTimer = setTimeout(() => setPhase("reveal"), 1500);
    return () => clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    if (phase !== "reveal") return;
    const timers: NodeJS.Timeout[] = [];
    for (let i = 1; i <= 5; i++) {
      timers.push(setTimeout(() => setVisibleSections(i), i * 400));
    }
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  const chartData = data.nutrition.map((n) => ({ name: n.name, value: n.value }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90" onClick={onClose}>
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-zinc-900 border border-zinc-800 rounded-none m-4"
        onClick={(e) => e.stopPropagation()}
      >
        {phase === "loading" && (
          <div className="flex flex-col items-center justify-center h-64 bg-zinc-900 text-amber-400">
            <span className="font-mono text-xs tracking-[0.3em] uppercase">
              LOADING...
            </span>
          </div>
        )}

        {phase === "reveal" && (
          <div className="divide-y-2 divide-foreground">
            {/* Header */}
            <div className="p-6 flex justify-between items-start">
              <div>
                <div className="text-[10px] tracking-widest uppercase text-zinc-500 mb-1">
                  FOOD AUTOPSY REPORT
                </div>
                <h3 className="font-mono font-bold text-2xl uppercase text-white">{data.dish}</h3>
                <p className="font-body text-xs text-zinc-400 mt-1">
                  {vendor.name} · {vendor.city}
                </p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-zinc-800 transition-colors rounded-none">
                <X size={20} />
              </button>
            </div>

            {/* Nutrition Chart */}
            {visibleSections >= 1 && (
              <div className="p-6 animate-slide-up bg-zinc-900 border-t border-zinc-800">
                <div className="text-[10px] tracking-widest uppercase text-zinc-500 mb-4">
                  NUTRITION BREAKDOWN
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-none p-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={chartData} layout="vertical">
                      <XAxis
                        type="number"
                        tick={{ fontSize: 11, fill: "#71717a" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={70}
                        tick={{ fontSize: 11, fill: "#71717a" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#18181b",
                          borderColor: "#27272a",
                          borderRadius: 0,
                          color: "#fafafa",
                          fontSize: 12,
                        }}
                        cursor={{ fill: "#27272a" }}
                      />
                      <Bar dataKey="value">
                        {chartData.map((_, i) => (
                          <Cell key={i} fill="#f59e0b" />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Ingredients */}
            {visibleSections >= 2 && (
              <div className="p-6 animate-slide-up">
                <div className="text-[10px] tracking-widest uppercase text-zinc-500 mb-4">
                  INGREDIENT ANALYSIS
                </div>
                <table className="w-full font-body text-sm">
                  <thead>
                    <tr className="border-b-2 border-foreground">
                      <th className="text-left py-2 font-medium">INGREDIENT</th>
                      <th className="text-left py-2 font-medium">AMOUNT</th>
                      <th className="text-left py-2 font-medium">QUALITY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.ingredients.map((ing) => (
                      <tr key={ing.name} className="border-b border-foreground/20">
                        <td className="py-2">{ing.name}</td>
                        <td className="py-2">{ing.amount}</td>
                        <td className="py-2">{ing.quality}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Adulteration Tests */}
            {visibleSections >= 3 && (
              <div className="p-6 animate-slide-up">
                <div className="text-[10px] tracking-widest uppercase text-zinc-500 mb-4">
                  ADULTERATION TEST RESULTS
                </div>
                <div className="space-y-2">
                  {data.tests.map((t) => (
                    <div key={t.name} className="flex items-center justify-between p-3 forensic-module bg-background">
                      <span className="font-body text-sm">{t.name}</span>
                      <span
                        className={`font-display font-bold uppercase text-xs px-3 py-1 ${
                          t.result === "pass"
                            ? "text-emerald-400 font-mono text-xs uppercase"
                            : "text-red-400 font-mono text-xs uppercase"
                        }`}
                      >
                        {t.result}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Community Rating */}
            {visibleSections >= 4 && (
              <div className="p-6 animate-slide-up">
                <div className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground mb-4">
                  COMMUNITY RATING
                </div>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={24}
                      className={s <= Math.round(data.rating) ? "text-accent fill-accent" : "text-muted-foreground"}
                    />
                  ))}
                  <span className="font-display font-bold text-xl ml-2">{data.rating}</span>
                  <span className="font-body text-sm text-muted-foreground">/ 5.0</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodAutopsyModal;
