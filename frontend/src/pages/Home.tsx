import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { vendorsApi } from '../lib/api';
import VendorCard from '../components/VendorCard';
import { Vendor } from '../types';

const stats = [
  { value: '2,400+', label: 'Vendors Mapped' },
  { value: '18,000+', label: 'Dishes Documented' },
  { value: '4,200+', label: 'Food Tests Filed' },
  { value: '31 Cities', label: 'Coverage' },
];

export default function Home() {
  const { data } = useQuery({
    queryKey: ['vendors', 'featured'],
    queryFn: () => vendorsApi.list({ limit: 6 }),
    select: (r) => r.data.data.vendors as Vendor[],
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Hero */}
      <section className="border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-[11px] tracking-[0.4em] text-amber-400 uppercase font-bold mb-6">
            India's Food Intelligence Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-black font-mono leading-none mb-6 uppercase">
            Know What<br />
            <span className="text-amber-400">You Eat.</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mb-10">
            Crowdsourced nutrition data, food authenticity tests, and vendor transparency scores.
            Not delivery. Not discounts. Just truth about your food.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/map" className="bg-amber-400 text-black font-black text-sm px-8 py-3 hover:bg-amber-300 transition-colors uppercase tracking-widest">
              Explore Food Map
            </Link>
            <Link to="/contribute" className="border border-zinc-700 text-white font-bold text-sm px-8 py-3 hover:border-amber-400 transition-colors uppercase tracking-widest">
              + Contribute Data
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-zinc-800">
          {stats.map((s) => (
            <div key={s.label} className="px-6 first:pl-0">
              <div className="text-3xl font-black font-mono text-amber-400">{s.value}</div>
              <div className="text-[10px] tracking-widest text-zinc-500 uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* What we do */}
      <section className="border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-[11px] tracking-[0.3em] text-zinc-500 uppercase mb-8">Platform Features</div>
          <div className="grid md:grid-cols-3 gap-0">
            {[
              {
                icon: '⚗',
                title: 'Food Autopsy Reports',
                desc: 'Every dish gets a full breakdown: nutrition, ingredients, adulteration tests, community safety score.',
              },
              {
                icon: '🗺',
                title: 'Food Intelligence Map',
                desc: 'Navigate vendors by location, safety score, and food type. Color-coded for verified and flagged vendors.',
              },
              {
                icon: '📊',
                title: 'Vendor Analytics',
                desc: 'Small vendors get data tools normally reserved for large chains: demand trends, ratings, menu analytics.',
              },
            ].map((f) => (
              <div key={f.title} className="border border-zinc-800 p-8">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-black font-mono text-white text-lg uppercase mb-3">{f.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured vendors */}
      {data && data.length > 0 && (
        <section className="border-b border-zinc-800">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="flex items-center justify-between mb-8">
              <div className="text-[11px] tracking-[0.3em] text-zinc-500 uppercase">Recently Added Vendors</div>
              <Link to="/map" className="text-amber-400 text-xs tracking-widest uppercase hover:text-amber-300">
                View all →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {data.slice(0, 6).map((v) => <VendorCard key={v.id} vendor={v} />)}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section>
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="text-[11px] tracking-[0.3em] text-zinc-600 uppercase mb-4">Open Data Mission</div>
          <h2 className="text-4xl font-black font-mono uppercase mb-4">
            India deserves to know<br />what's in its food.
          </h2>
          <p className="text-zinc-500 text-sm max-w-md mx-auto mb-8">
            Every test you submit, every vendor you document, and every dish you log builds the country's first open food intelligence layer.
          </p>
          <Link to="/contribute" className="bg-zinc-900 border border-zinc-700 text-white font-bold text-sm px-8 py-3 hover:border-amber-400 transition-colors uppercase tracking-widest">
            Start Contributing
          </Link>
        </div>
      </section>
    </div>
  );
}
