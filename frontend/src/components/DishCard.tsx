import { Dish } from '../types';

interface Props {
  dish: Dish;
  onClick?: (dish: Dish) => void;
}

export default function DishCard({ dish, onClick }: Props) {
  return (
    <div
      className="bg-zinc-900 border border-zinc-800 hover:border-amber-400/50 transition-all duration-200 p-4 cursor-pointer group"
      onClick={() => onClick?.(dish)}
    >
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1">
          <h4 className="font-bold text-white font-mono group-hover:text-amber-400 transition-colors">
            {dish.name}
          </h4>
          {dish.vendor && (
            <p className="text-zinc-500 text-xs mt-0.5">{dish.vendor.name}</p>
          )}
        </div>
        {dish.price && (
          <span className="text-amber-400 font-bold font-mono text-sm">₹{dish.price}</span>
        )}
      </div>

      {/* Nutrition bar */}
      {dish.calories && (
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-zinc-500 tracking-widest uppercase">Nutrition /serving</span>
            <span className="text-amber-400 font-mono text-xs font-bold">{dish.calories} kcal</span>
          </div>
          <div className="flex gap-1 h-1.5">
            {dish.protein && (
              <div
                className="bg-blue-500 rounded-sm"
                style={{ flex: dish.protein }}
                title={`Protein: ${dish.protein}g`}
              />
            )}
            {dish.carbs && (
              <div
                className="bg-amber-500 rounded-sm"
                style={{ flex: dish.carbs }}
                title={`Carbs: ${dish.carbs}g`}
              />
            )}
            {dish.fat && (
              <div
                className="bg-red-500 rounded-sm"
                style={{ flex: dish.fat }}
                title={`Fat: ${dish.fat}g`}
              />
            )}
          </div>
          <div className="flex gap-3 mt-1">
            {dish.protein && <span className="text-[9px] text-blue-400">P: {dish.protein}g</span>}
            {dish.carbs && <span className="text-[9px] text-amber-400">C: {dish.carbs}g</span>}
            {dish.fat && <span className="text-[9px] text-red-400">F: {dish.fat}g</span>}
          </div>
        </div>
      )}

      {/* Test count */}
      {dish._count && (
        <div className="mt-3 pt-3 border-t border-zinc-800 flex gap-3">
          <span className="text-[10px] text-zinc-500">{dish._count.foodTests} tests</span>
          <span className="text-[10px] text-zinc-500">{dish._count.reports} reports</span>
        </div>
      )}

      <div className="mt-2 text-[10px] text-zinc-600 tracking-widest uppercase">
        Click to view autopsy report →
      </div>
    </div>
  );
}
