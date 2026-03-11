import ContributionFlow from '../components/ContributionFlow';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Contribute() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [loading, user, navigate]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="text-[10px] tracking-[0.3em] text-amber-400 uppercase font-bold mb-3">
            Community Intelligence
          </div>
          <h1 className="text-4xl font-black font-mono uppercase mb-3">Contribute Data</h1>
          <p className="text-zinc-400 text-sm max-w-lg">
            Every vendor you document, every dish you log, and every food test you submit builds India's open food intelligence layer.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <ContributionFlow />

          <div className="space-y-4">
            <div className="text-[10px] tracking-[0.25em] text-zinc-500 uppercase font-bold mb-4">
              Why contribute?
            </div>
            {[
              { icon: '🔍', title: 'Food Transparency', desc: 'Help people know what\'s really in their food.' },
              { icon: '🛡', title: 'Adulteration Alerts', desc: 'Your test reports protect the entire community.' },
              { icon: '📊', title: 'Open Dataset', desc: 'All data becomes part of India\'s public food intelligence.' },
              { icon: '🏪', title: 'Empower Vendors', desc: 'Good vendors get recognized and rewarded through data.' },
            ].map((item) => (
              <div key={item.title} className="bg-zinc-900 border border-zinc-800 p-4 flex gap-4">
                <div className="text-2xl">{item.icon}</div>
                <div>
                  <div className="font-bold text-white text-sm">{item.title}</div>
                  <div className="text-zinc-500 text-xs mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}

            <div className="border border-dashed border-zinc-700 p-4 text-center">
              <div className="text-zinc-500 text-xs tracking-widest uppercase">
                Data reviewed and published within 24 hours
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
