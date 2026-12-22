import React, { useState } from 'react';
import { KeyRound, Save, User as UserIcon } from 'lucide-react';
import { Badge, Button, Card } from '../components/ui/Primitives';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../lib/api';
import { Language, User } from '../types';

const AVATAR_COLORS = ['#6488FF', '#70D6B0', '#A78BFA', '#F0A36B', '#4B5563', '#0D9488'];

export function ProfilePage() {
  const { user, setUser } = useAuth();
  const { notify } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [preferredLanguage, setPreferredLanguage] = useState<Language>(user?.preferredLanguage || 'python');
  const [skillLevel, setSkillLevel] = useState<'beginner' | 'intermediate' | 'advanced'>(user?.skillLevel || 'beginner');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(user?.dailyGoalMinutes || 30);
  const [avatarColor, setAvatarColor] = useState(user?.avatarColor || '#6488FF');
  const [saving, setSaving] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [changingPw, setChangingPw] = useState(false);

  if (!user) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await apiRequest<{ user: User }>('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({
          name,
          bio,
          preferredLanguage,
          skillLevel,
          dailyGoalMinutes: Number(dailyGoalMinutes),
          avatarColor
        })
      });
      setUser(res.user);
      notify({ title: 'Profile updated', variant: 'success' });
    } catch (err) {
      notify({ title: 'Update failed', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangingPw(true);
    try {
      await apiRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword })
      });
      setCurrentPassword('');
      setNewPassword('');
      notify({ title: 'Password updated', variant: 'success' });
    } catch (err) {
      notify({ title: 'Password error', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setChangingPw(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4 pb-6 border-b border-[var(--border-subtle)]">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center font-mono text-xl font-bold text-white border border-[var(--border-subtle)]"
          style={{ backgroundColor: avatarColor }}
        >
          {user.name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold">{user.name}</h1>
          <p className="text-sm text-[var(--text-muted)]">{user.email}</p>
          <div className="flex items-center gap-2 mt-1.5">
            <Badge tone="purple">Lv.{user.level} · {user.levelTitle}</Badge>
            <Badge tone="blue">{user.xp} XP</Badge>
          </div>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <h2 className="font-display font-bold text-base flex items-center gap-2">
            <UserIcon className="w-4 h-4 text-[#6488FF]" /> Profile &amp; Study Preferences
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg cm-elevated text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Daily Goal (Minutes)</label>
              <input
                type="number"
                min={10}
                max={240}
                value={dailyGoalMinutes}
                onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-lg cm-elevated text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Preferred Language</label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value as Language)}
                className="w-full px-3.5 py-2 rounded-lg cm-elevated text-sm"
              >
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="c">C</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Experience Level</label>
              <select
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value as any)}
                className="w-full px-3.5 py-2 rounded-lg cm-elevated text-sm"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg cm-elevated text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] block mb-2">Avatar Accent</label>
            <div className="flex gap-2.5">
              {AVATAR_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setAvatarColor(c)}
                  className={`w-7 h-7 rounded-md cursor-pointer transition-transform ${
                    avatarColor === c ? 'ring-2 ring-[var(--text-primary)] scale-105' : 'opacity-70'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <Button type="submit" loading={saving}>
            <Save className="w-3.5 h-3.5" /> Save Changes
          </Button>
        </form>
      </Card>

      <Card>
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <h2 className="font-display font-bold text-base flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#A78BFA]" /> Password &amp; Security
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current Password"
              className="px-3.5 py-2 rounded-lg cm-elevated text-sm"
            />
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New Password (6+ chars)"
              className="px-3.5 py-2 rounded-lg cm-elevated text-sm"
            />
          </div>
          <Button type="submit" variant="secondary" loading={changingPw}>
            Update Password
          </Button>
        </form>
      </Card>
    </div>
  );
}
