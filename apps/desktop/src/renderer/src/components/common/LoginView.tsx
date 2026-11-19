import React, { useState } from 'react';
import { Pickaxe, AlertCircle, Lock, User, KeyRound, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const LoginView: React.FC = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('Quarry@Admin2026!');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(username.trim(), password);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Authentication failed. Please verify credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#141414] text-white select-none p-4">
      <div className="w-full max-w-md p-8 bg-[#1E1E1E] rounded-xl shadow-2xl border border-[#2D2D2D]">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center p-3.5 bg-gold rounded-xl shadow-lg mb-3">
            <Pickaxe className="w-8 h-8 text-charcoal-950 stroke-[2.5]" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white font-sans">
            Quarry<span className="text-gold">Books</span>
          </h1>
          <p className="text-xs text-gold-muted mt-1 uppercase tracking-wider font-semibold">
            Official Accounting & Inventory (Application A)
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            Jetty Satyanarayana & Others (Stone Crushing Unit)
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 bg-red-900/40 border border-red-500/60 text-red-200 rounded-lg text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Operator Username
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#333333] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition font-medium"
                placeholder="Enter username"
              />
              <User className="w-4 h-4 text-gray-500 absolute right-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Secure Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#333333] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition font-medium"
                placeholder="••••••••••••"
              />
              <KeyRound className="w-4 h-4 text-gray-500 absolute right-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-gold hover:bg-gold-hover active:bg-yellow-600 text-charcoal-950 text-sm font-bold rounded-lg shadow-md transition flex items-center justify-center gap-2 mt-3 disabled:opacity-50"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In to Official Books</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#2D2D2D] text-center">
          <p className="text-[11px] text-gray-400 font-medium">
            Authorized Desktop Workstation Access Only
          </p>
        </div>
      </div>
    </div>
  );
};
export default LoginView;
