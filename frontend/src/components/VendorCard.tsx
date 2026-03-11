import { Vendor } from '../types';
import { Link } from 'react-router-dom';

interface Props {
  vendor: Vendor;
}

export default function VendorCard({ vendor }: Props) {
  const score = vendor.transparencyScore;
  const barColor =
    score < 40 ? 'bg-red-500' : score < 70 ? 'bg-amber-400' : 'bg-emerald-400';

  return (
    <Link to={`/vendors/${vendor.id}`}>
      <div className="bg-zinc-900 border border-zinc-800 rounded-none hover:border-amber-400 transition-colors p-5 group cursor-pointer">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {vendor.isVerified && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-widest text-amber-400 border border-amber-400/40 px-2 py-0.5 uppercase">
                  VERIFIED
                </span>
              )}
            </div>
            <h3 className="font-bold text-white text-lg leading-tight group-hover:text-amber-400 transition-colors font-mono truncate">
              {vendor.name}
            </h3>
            <p className="text-zinc-500 text-xs mt-1 truncate">
              {vendor.address}
            </p>
            <div className="mt-1 text-[10px] tracking-widest uppercase text-amber-400">
              {vendor.city}
            </div>
          </div>
          <div className="min-w-[80px] flex flex-col gap-1 items-end">
            <div className="w-full h-1.5 bg-zinc-800 rounded-none overflow-hidden">
              <div
                className={`${barColor} h-1.5`}
                style={{ width: `${Math.max(5, Math.min(100, Math.round(score)))}%` }}
              />
            </div>
            <div className="text-xl font-black font-mono text-amber-400">
              {Math.round(score)}
            </div>
            <div className="text-[9px] tracking-widest text-zinc-500 uppercase">
              Score
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex items-center justify-between pt-3 border-t border-zinc-800 mt-3">
          <span className="text-[10px] font-bold tracking-widest text-zinc-400 border border-zinc-700 px-2 py-0.5 uppercase">
            {vendor.foodType}
          </span>
          <span className="text-[10px] tracking-widest uppercase text-amber-400">
            VIEW AUTOPSY
          </span>
        </div>
      </div>
    </Link>
  );
}
