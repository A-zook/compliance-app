import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Eye, EyeOff, Lock } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';

export function LoginPage() {
  const [email, setEmail] = useState('a.chen@passpoint.io');
  const [password, setPassword] = useState('compliance2024');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Email and password are required.'); return; }
    setLoading(true);
    setError('');
    await new Promise((r) => setTimeout(r, 900));
    login(email);
    setLoading(false);
    navigate('/app');
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className="w-[360px]" style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: 36 }}>
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-7">
          <div className="w-8 h-8 bg-[#1f6feb] rounded-lg flex items-center justify-center">
            <ShieldAlert size={18} color="white" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#e6edf3] uppercase tracking-wide">Passpoint</div>
            <div className="text-[10px] text-[#656d76] tracking-widest uppercase">Compliance Console</div>
          </div>
        </div>

        <h1 className="text-lg font-bold text-center text-[#e6edf3] mb-1">Analyst Sign In</h1>
        <p className="text-xs text-center text-[#656d76] mb-6">Access restricted to authorized compliance personnel.</p>

        {error && (
          <div className="bg-red-950/40 border border-red-400/30 rounded-md px-3 py-2 text-xs text-red-400 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3.5">
            <label className="block text-[11px] font-semibold text-[#656d76] uppercase tracking-wider mb-1.5">Work Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="analyst@company.com"
              className="w-full px-3 py-2 text-sm rounded-md outline-none focus:border-[#388bfd] text-[#e6edf3]"
              style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
            />
          </div>
          <div className="mb-5">
            <label className="block text-[11px] font-semibold text-[#656d76] uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-3 py-2 pr-10 text-sm rounded-md outline-none focus:border-[#388bfd] text-[#e6edf3]"
                style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#656d76] hover:text-[#8b949e] cursor-pointer"
              >
                {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-md text-sm font-semibold text-white bg-[#1f6feb] hover:bg-[#388bfd] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading ? 'Signing in...' : 'Sign In to Console'}
          </button>
        </form>

        <div className="mt-4 p-3 rounded-md text-[11px] text-[#656d76] text-center leading-relaxed" style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}>
          <Lock size={11} className="inline mr-1 mb-0.5" />
          This system is for authorized compliance analysts only. All access is monitored and logged. Unauthorized access is prohibited.
        </div>

        <p className="mt-3 text-center text-[11px] text-[#656d76]">
          Demo:{' '}
          <button
            onClick={() => setEmail('a.chen@passpoint.io')}
            className="text-blue-400 cursor-pointer hover:underline"
          >
            a.chen@passpoint.io
          </button>
          {' '}/ any password
        </p>
      </div>
    </div>
  );
}
