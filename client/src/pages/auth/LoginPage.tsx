import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import { Button, Card } from '../../components/ui/Primitives';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { apiRequest } from '../../lib/api';

export function LoginPage() {
  const { login } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleEnabled, setGoogleEnabled] = useState(false);

  useEffect(() => {
    apiRequest<{ googleEnabled: boolean }>('/auth/providers')
      .then((d) => setGoogleEnabled(d.googleEnabled))
      .catch(() => undefined);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = await login(email, password);
      notify({ title: `Welcome back, ${user.name}`, variant: 'success' });
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError(null);
    setLoading(true);
    try {
      const user = await login(demoEmail, demoPass);
      notify({ title: `Signed in as ${user.name}`, variant: 'success' });
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Quick sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12 cm-subtle-grid">
      <Card className="w-full max-w-md space-y-6 p-7">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#6488FF]">Sign In</span>
          <h1 className="font-display text-2xl font-bold">Welcome back to CodeMaster</h1>
          <p className="text-sm text-[var(--text-secondary)]">Pick up right where you left off.</p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-[#F87171]/10 border border-[#F87171]/30 text-xs text-[#F87171]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-9 pr-3 py-2 rounded-lg cm-elevated text-sm focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-mono text-[var(--text-muted)]">Password</label>
              <Link to="/forgot-password" className="text-xs text-[#6488FF] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 rounded-lg cm-elevated text-sm focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"
              />
            </div>
          </div>

          <Button type="submit" loading={loading} className="w-full">
            Sign In
          </Button>
        </form>

        {googleEnabled && (
          <a
            href="/api/auth/google"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg cm-elevated text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            Continue with Google
          </a>
        )}

        <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] block">
            Quick Demo Access
          </span>
          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => quickLogin('student@codemaster.dev', 'Student@123')}
            >
              Demo Student
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => quickLogin('admin@codemaster.dev', 'Admin@123')}
            >
              Demo Admin
            </Button>
          </div>
        </div>

        <p className="text-center text-xs text-[var(--text-muted)]">
          No account yet?{' '}
          <Link to="/register" className="text-[#6488FF] font-medium hover:underline">
            Create an account
          </Link>
        </p>
      </Card>
    </div>
  );
}
