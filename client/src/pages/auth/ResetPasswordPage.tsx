import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Button, Card } from '../../components/ui/Primitives';
import { useToast } from '../../context/ToastContext';
import { apiRequest } from '../../lib/api';

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { notify } = useToast();

  const [token, setToken] = useState(params.get('token') || '');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await apiRequest('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, newPassword })
      });
      notify({ title: 'Password updated', message: 'You may now sign in.', variant: 'success' });
      navigate('/login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12 cm-subtle-grid">
      <Card className="w-full max-w-md space-y-5 p-7">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#70D6B0]">Account Security</span>
          <h1 className="font-display text-2xl font-bold">Choose a new password</h1>
        </div>

        {error && <div className="p-3 rounded-lg bg-[#F87171]/10 border border-[#F87171]/30 text-xs text-[#F87171]">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Reset Token</label>
            <input
              type="text"
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste reset token"
              className="w-full px-3.5 py-2 rounded-lg cm-elevated text-xs font-mono"
            />
          </div>
          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">New Password (6+ chars)</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
                className="w-full pl-9 pr-3 py-2 rounded-lg cm-elevated text-sm"
              />
            </div>
          </div>
          <Button type="submit" loading={loading} className="w-full">Reset Password</Button>
        </form>

        <p className="text-center text-xs text-[var(--text-muted)]">
          <Link to="/login" className="text-[#6488FF] hover:underline">Back to Login</Link>
        </p>
      </Card>
    </div>
  );
}
