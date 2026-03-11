import IndiaMap from "./IndiaMap";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="bg-card py-16 md:py-24">
      <div className="forensic-container">
        <div className="max-w-3xl mb-10">
          <h1 className="font-mono font-black uppercase text-5xl tracking-tight text-white mb-4">
            INDIA'S FOOD TRUTH PLATFORM
          </h1>
          <p className="font-body text-sm text-zinc-400 max-w-2xl mb-6">
            MyFoodStat is a community-powered forensic layer that maps nutrition, authenticity, and safety signals across India&apos;s food system.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/map"
              className="bg-amber-400 text-black text-[11px] tracking-widest uppercase px-6 py-3 border border-amber-400 rounded-none"
            >
              EXPLORE MAP
            </Link>
            <Link
              to="/contribute"
              className="bg-zinc-950 text-white text-[11px] tracking-widest uppercase px-6 py-3 border border-zinc-800 rounded-none hover:border-amber-400"
            >
              CONTRIBUTE DATA
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {[
            { label: 'Total Vendors', value: '2,400+' },
            { label: 'Cities Covered', value: '31' },
            { label: 'Food Tests', value: '4,200+' },
            { label: 'Reports Filed', value: '18,000+' },
          ].map((stat) => (
            <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-none px-4 py-3">
              <div className="font-mono text-xl text-amber-400">{stat.value}</div>
              <div className="text-[10px] tracking-widest uppercase text-zinc-500 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="forensic-module p-4 md:p-6">
          <div className="flex items-center gap-2 mb-4 border-b-2 border-foreground pb-2">
            <div className="w-2 h-2 bg-forensic-blue" />
            <span className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground">
              LIVE FOOD DATA POINTS — INDIA
            </span>
          </div>
          <IndiaMap />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
