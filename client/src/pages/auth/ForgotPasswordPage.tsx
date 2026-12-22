import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Button, Card } from '../../components/ui/Primitives';
import { apiRequest } from '../../lib/api';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [devToken, setDevToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await apiRequest<{ message: string; devResetToken?: string }>('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email })
      });
      setMessage(res.message);
      if (res.devResetToken) setDevToken(res.devResetToken);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12 cm-subtle-grid">
      <Card className="w-full max-w-md space-y-5 p-7">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#6488FF]">Password Recovery</span>
          <h1 className="font-display text-2xl font-bold">Reset your password</h1>
          <p className="text-sm text-[var(--text-secondary)]">Enter your account email to generate a reset token.</p>
        </div>

        {error && <div className="p-3 rounded-lg bg-[#F87171]/10 border border-[#F87171]/30 text-xs text-[#F87171]">{error}</div>}
        {message && <div className="p-3 rounded-lg bg-[#70D6B0]/10 border border-[#70D6B0]/30 text-xs text-[#70D6B0]">{message}</div>}

        {devToken && (
          <div className="p-3 rounded-lg cm-elevated space-y-1.5 text-xs">
            <p className="font-mono font-semibold text-[#6488FF]">Dev Reset Link Ready:</p>
            <Link to={`/reset-password?token=${devToken}`} className="block underline text-[#A78BFA] break-all">
              Continue to Reset Password →
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full pl-9 pr-3 py-2 rounded-lg cm-elevated text-sm"
            />
          </div>
          <Button type="submit" loading={loading} className="w-full">Send Reset Token</Button>
        </form>

        <p className="text-center text-xs text-[var(--text-muted)]">
          <Link to="/login" className="text-[#6488FF] hover:underline">Back to Login</Link>
        </p>
      </Card>
    </div>
  );
}
