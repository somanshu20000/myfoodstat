import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ email: '', username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true); setError('');
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.email, form.username, form.password);
      }
      navigate('/');
    } catch (e: unknown) {
      const err = e as { response?: { data?: { error?: string } } };
      setError(err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = 'bg-zinc-900 border border-zinc-700 text-white text-sm px-3 py-2 w-full focus:outline-none focus:border-amber-400 transition-colors font-mono placeholder:text-zinc-600';

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="bg-amber-400 text-black text-xs font-black px-2 py-0.5">MFS</div>
            <span className="font-bold text-white font-mono text-sm">MyFoodStat</span>
          </Link>
          <h1 className="text-2xl font-black font-mono uppercase text-white">
            {mode === 'login' ? 'Sign In' : 'Join the Network'}
          </h1>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 p-6">
          {/* Mode toggle */}
          <div className="flex mb-6 border border-zinc-800">
            {(['login', 'register'] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(''); }}
                className={`flex-1 text-[10px] tracking-widest uppercase font-bold py-2 transition-colors ${
                  mode === m ? 'bg-zinc-800 text-white' : 'text-zinc-600 hover:text-zinc-400'
                }`}
              >
                {m === 'login' ? 'Login' : 'Register'}
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-800 text-red-400 text-xs p-3 mb-4">{error}</div>
          )}

          <div className="space-y-4">
            <div>
              <label className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold block mb-1">Email</label>
              <input className={inputCls} type="email" placeholder="you@example.com"
                value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
            </div>

            {mode === 'register' && (
              <div>
                <label className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold block mb-1">Username</label>
                <input className={inputCls} placeholder="foodie_inspector"
                  value={form.username} onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))} />
              </div>
            )}

            <div>
              <label className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold block mb-1">Password</label>
              <input className={inputCls} type="password" placeholder="••••••••"
                value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} />
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-amber-400 text-black font-black text-xs py-3 hover:bg-amber-300 disabled:opacity-50 uppercase tracking-widest mt-2"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
