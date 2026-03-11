import { useState } from 'react';
import VendorDashboard from '../components/VendorDashboard';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user } = useAuth();
  const [vendorId, setVendorId] = useState('');
  const [activeId, setActiveId] = useState('');

  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-zinc-500 text-sm mb-4">Please log in to access the vendor dashboard.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="text-[10px] tracking-[0.3em] text-amber-400 uppercase font-bold mb-2">
            Vendor Intelligence Console
          </div>
          <h1 className="text-3xl font-black font-mono uppercase">Dashboard</h1>
          <p className="text-zinc-500 text-sm mt-1">Analytics and insights for your food operation.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {!activeId ? (
          <div className="max-w-md">
            <div className="text-[10px] tracking-widest text-zinc-500 uppercase mb-3">Enter Vendor ID</div>
            <div className="flex gap-3">
              <input
                className="flex-1 bg-zinc-900 border border-zinc-700 text-white text-sm px-3 py-2 focus:outline-none focus:border-amber-400 font-mono"
                placeholder="your-vendor-id"
                value={vendorId}
                onChange={(e) => setVendorId(e.target.value)}
              />
              <button
                className="bg-amber-400 text-black font-bold text-xs px-6 py-2 hover:bg-amber-300 disabled:opacity-50"
                onClick={() => setActiveId(vendorId)}
                disabled={!vendorId}
              >
                Load
              </button>
            </div>
            <p className="text-zinc-600 text-xs mt-2">
              You can find your vendor ID on your vendor profile page URL.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="font-mono text-zinc-500 text-xs">Vendor ID: {activeId}</div>
              <button
                onClick={() => { setActiveId(''); setVendorId(''); }}
                className="text-xs text-zinc-600 hover:text-zinc-400 border border-zinc-800 px-3 py-1"
              >
                Switch Vendor
              </button>
            </div>
            <VendorDashboard vendorId={activeId} />
          </div>
        )}
      </div>
    </div>
  );
}
