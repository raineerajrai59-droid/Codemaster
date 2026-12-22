import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User as UserIcon } from 'lucide-react';
import { Button, Card } from '../../components/ui/Primitives';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Language } from '../../types';

export function RegisterPage() {
  const { register } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<Language>('python');
  const [skillLevel, setSkillLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = await register({ name, email, password, preferredLanguage, skillLevel });
      notify({ title: `Welcome to CodeMaster, ${user.name}`, variant: 'xp', message: 'Your workspace is ready.' });
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12 cm-subtle-grid">
      <Card className="w-full max-w-md space-y-6 p-7">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#70D6B0]">Create Account</span>
          <h1 className="font-display text-2xl font-bold">Start learning with CodeMaster</h1>
          <p className="text-sm text-[var(--text-secondary)]">Interactive Java, Python, and C tracks.</p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-[#F87171]/10 border border-[#F87171]/30 text-xs text-[#F87171]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Full Name</label>
            <div className="relative">
              <UserIcon className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
              <input
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full pl-9 pr-3 py-2 rounded-lg cm-elevated text-sm focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full pl-9 pr-3 py-2 rounded-lg cm-elevated text-sm focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Password (6+ chars)</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a secure password"
                className="w-full pl-9 pr-3 py-2 rounded-lg cm-elevated text-sm focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Primary Track</label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value as Language)}
                className="w-full px-3 py-2 rounded-lg cm-elevated text-sm"
              >
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="c">C</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Level</label>
              <select
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value as 'beginner' | 'intermediate' | 'advanced')}
                className="w-full px-3 py-2 rounded-lg cm-elevated text-sm"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <Button type="submit" loading={loading} className="w-full">
            Create Free Account
          </Button>
        </form>

        <p className="text-center text-xs text-[var(--text-muted)]">
          Already registered?{' '}
          <Link to="/login" className="text-[#6488FF] font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
