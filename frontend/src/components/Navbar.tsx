import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useState } from 'react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/map', label: 'Food Map' },
  { to: '/contribute', label: 'Contribute' },
  { to: '/dashboard', label: 'Dashboard' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Wordmark */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <span className="font-mono font-black text-amber-400 tracking-[0.35em] text-xs uppercase">
            MYFOODSTAT
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`relative text-[11px] tracking-widest uppercase font-bold transition-colors ${
                location.pathname === l.to
                  ? 'text-amber-400 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-amber-400'
                  : 'text-zinc-500 hover:text-amber-400'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Auth */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-zinc-500 text-xs font-mono">@{user.username}</span>
              <button
                onClick={logout}
                className="text-[11px] tracking-widest uppercase font-bold text-zinc-600 hover:text-white transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-[11px] tracking-widest uppercase font-bold bg-zinc-900 border border-zinc-700 px-4 py-1.5 text-white hover:border-amber-400 transition-colors"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-zinc-400 text-xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-6 py-4 space-y-4">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="block text-[11px] tracking-widest uppercase font-bold text-zinc-400 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          {user ? (
            <button onClick={() => { logout(); setMenuOpen(false); }}
              className="block text-[11px] tracking-widest uppercase font-bold text-red-400">
              Logout
            </button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)}
              className="block text-[11px] tracking-widest uppercase font-bold text-amber-400">
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
