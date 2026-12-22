import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Bot,
  Bug,
  CheckCircle2,
  Code2,
  Flame,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  Shield,
  Sun,
  Terminal,
  Trophy,
  User as UserIcon,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { apiRequest } from '../../lib/api';
import { DifficultyBadge, LangBadge, Modal } from '../ui/Primitives';

interface SearchResults {
  lessons: Array<{ id: number; slug: string; title: string; language: string; difficulty: string }>;
  debugging: Array<{ id: number; slug: string; title: string; language: string; difficulty: string; bug_category: string }>;
  challenges: Array<{ id: number; slug: string; title: string; difficulty: string; category: string }>;
  keywords: Array<{ language: string; keyword: string; meaning: string }>;
}

const PUBLIC_NAV = [
  { to: '/courses', label: 'Courses' },
  { to: '/challenges', label: 'Practice' },
  { to: '/debugging', label: 'Debugging' },
  { to: '/#features', label: 'Features' }
];

const WORKSPACE_GROUPS = [
  {
    label: 'Learn',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, authOnly: true },
      { to: '/courses', label: 'Courses', icon: BookOpen, authOnly: false },
      { to: '/tutor', label: 'AI Tutor', icon: Bot, authOnly: true }
    ]
  },
  {
    label: 'Practice',
    items: [
      { to: '/playground', label: 'Code Editor', icon: Terminal, authOnly: false },
      { to: '/debugging', label: 'Debugging Arena', icon: Bug, authOnly: false },
      { to: '/challenges', label: 'Challenges', icon: Code2, authOnly: false },
      { to: '/quizzes', label: 'Quizzes', icon: HelpCircle, authOnly: false }
    ]
  },
  {
    label: 'Community',
    items: [{ to: '/leaderboard', label: 'Leaderboard', icon: Trophy, authOnly: false }]
  }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLang, setSearchLang] = useState('');
  const [searchDiff, setSearchDiff] = useState('');
  const [results, setResults] = useState<SearchResults | null>(null);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash, user?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const handle = setTimeout(async () => {
      setSearching(true);
      try {
        const params = new URLSearchParams();
        if (searchQuery.trim()) params.set('q', searchQuery.trim());
        if (searchLang) params.set('language', searchLang);
        if (searchDiff) params.set('difficulty', searchDiff);
        const data = await apiRequest<SearchResults>(`/search?${params.toString()}`);
        setResults(data);
      } catch {
        setResults(null);
      } finally {
        setSearching(false);
      }
    }, 200);
    return () => clearTimeout(handle);
  }, [searchOpen, searchQuery, searchLang, searchDiff]);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    await logout();
    navigate('/');
  };

  const handlePublicLinkClick = (to: string) => {
    setMobileMenuOpen(false);
    if (to === '/#features' && location.pathname === '/') {
      const el = document.getElementById('features');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Compact Sticky Top Navigation */}
      <header className="sticky top-0 z-40 h-14 cm-glass px-4 lg:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className={`${user ? 'lg:hidden' : 'md:hidden'} p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer`}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#1D2026" stroke="#30333A" strokeWidth="1.5" />
              <path d="M9 8.5L5.5 12L9 15.5" stroke="#6488FF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15 8.5L18.5 12L15 15.5" stroke="#70D6B0" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M13 7.5L11 16.5" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="font-display font-bold text-[15px] tracking-tight text-[var(--text-primary)]">
              CodeMaster
            </span>
          </Link>
        </div>

        {/* Logged-out Compact Navigation */}
        {!user && (
          <nav className="hidden md:flex items-center gap-1">
            {PUBLIC_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => handlePublicLinkClick(item.to)}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                  location.pathname === item.to
                    ? 'text-[var(--text-primary)] bg-[var(--bg-surface)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden lg:inline-block font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#F0A36B]" /> : <Moon className="w-4 h-4 text-[#4666E5]" />}
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--accent-orange)]">
                <Flame className="w-3.5 h-3.5" />
                {user.currentStreak}d
              </div>
              <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]">
                {user.xp} XP
              </div>
              <Link
                to="/profile"
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors"
              >
                <span
                  className="w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-mono font-semibold text-white"
                  style={{ backgroundColor: user.avatarColor }}
                >
                  {user.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="text-xs font-medium hidden sm:inline max-w-[100px] truncate">
                  {user.name}
                </span>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/login"
                className="text-[13px] font-medium px-3 py-1.5 rounded-lg whitespace-nowrap text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-[13px] font-medium px-3.5 py-1.5 rounded-lg whitespace-nowrap bg-[#6488FF] text-white hover:bg-[#5277F2] transition-colors"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Logged-in Desktop Sidebar + Mobile Drawer */}
        {(user || mobileMenuOpen) && (
          <aside
            className={`${user ? 'lg:flex' : 'md:hidden'} ${
              mobileMenuOpen ? 'fixed inset-y-14 left-0 z-40 flex shadow-2xl' : 'hidden'
            } w-60 shrink-0 flex-col justify-between bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)] p-3.5`}
          >
            <div className="space-y-5 overflow-y-auto">
              {!user && (
                <div className="space-y-1 pb-3 border-b border-[var(--border-subtle)]">
                  {PUBLIC_NAV.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => handlePublicLinkClick(item.to)}
                      className="block px-3 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}

              {WORKSPACE_GROUPS.map((group) => {
                const visibleItems = group.items.filter((i) => !i.authOnly || Boolean(user));
                if (visibleItems.length === 0) return null;
                return (
                  <div key={group.label}>
                    <div className="px-3 mb-1.5 text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                      {group.label}
                    </div>
                    <div className="space-y-0.5">
                      {visibleItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={() => setMobileMenuOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                                isActive
                                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-xs'
                                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]/50'
                              }`
                            }
                          >
                            <Icon className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
                            <span>{item.label}</span>
                          </NavLink>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {user?.role === 'admin' && (
                <div>
                  <div className="px-3 mb-1.5 text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                    Administration
                  </div>
                  <NavLink
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                        isActive
                          ? 'bg-[#A78BFA]/15 text-[#A78BFA] border border-[#A78BFA]/30'
                          : 'text-[#A78BFA] hover:bg-[#A78BFA]/10'
                      }`
                    }
                  >
                    <Shield className="w-4 h-4 shrink-0" />
                    <span>Admin Panel</span>
                  </NavLink>
                </div>
              )}
            </div>

            {user && (
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                <div className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-[var(--text-primary)]">Lv.{user.level}</span>
                    <span className="text-[11px] text-[#70D6B0] font-medium">{user.levelTitle}</span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                    <div
                      className="h-full bg-[#6488FF] transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.round(((user.xp % 250) / 250) * 100))}%` }}
                    />
                  </div>
                  <p className="text-[11px] font-mono text-[var(--text-muted)]">
                    {250 - (user.xp % 250)} XP to Lv.{user.level + 1}
                  </p>
                </div>

                <NavLink
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  Profile &amp; Settings
                </NavLink>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#F87171] hover:bg-[#F87171]/10 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Log out
                </button>
              </div>
            )}
          </aside>
        )}

        {/* Main Workspace Canvas */}
        <main className="flex-1 min-w-0 cm-page-enter">{children}</main>
      </div>

      {/* Global Search Command Palette */}
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Command Search"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lessons, debugging labs, challenges, keywords..."
                className="w-full pl-9 pr-3 py-2 rounded-lg cm-elevated text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"
              />
            </div>
            <select
              value={searchLang}
              onChange={(e) => setSearchLang(e.target.value)}
              className="px-2.5 py-2 rounded-lg cm-elevated text-xs text-[var(--text-primary)]"
            >
              <option value="">All Languages</option>
              <option value="java">Java</option>
              <option value="python">Python</option>
              <option value="c">C</option>
            </select>
            <select
              value={searchDiff}
              onChange={(e) => setSearchDiff(e.target.value)}
              className="px-2.5 py-2 rounded-lg cm-elevated text-xs text-[var(--text-primary)]"
            >
              <option value="">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          {searching && <p className="text-xs font-mono text-[var(--text-muted)]">Searching curriculum...</p>}

          {results && (
            <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
              {results.lessons.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Lessons ({results.lessons.length})
                  </h4>
                  <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-lg overflow-hidden">
                    {results.lessons.map((l) => (
                      <Link
                        key={l.id}
                        to={`/lessons/${l.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between px-3 py-2.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-secondary)] transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <BookOpen className="w-3.5 h-3.5 text-[#6488FF]" />
                          <span className="text-sm font-medium">{l.title}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <LangBadge language={l.language} />
                          <DifficultyBadge difficulty={l.difficulty} />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.debugging.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Debugging Labs ({results.debugging.length})
                  </h4>
                  <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-lg overflow-hidden">
                    {results.debugging.map((d) => (
                      <Link
                        key={d.id}
                        to={`/debugging?slug=${d.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between px-3 py-2.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-secondary)] transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <Bug className="w-3.5 h-3.5 text-[#F0A36B]" />
                          <div>
                            <span className="text-sm font-medium block">{d.title}</span>
                            <span className="text-[11px] text-[var(--text-muted)]">{d.bug_category}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <LangBadge language={d.language} />
                          <DifficultyBadge difficulty={d.difficulty} />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.challenges.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Coding Challenges ({results.challenges.length})
                  </h4>
                  <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-lg overflow-hidden">
                    {results.challenges.map((c) => (
                      <Link
                        key={c.id}
                        to={`/challenges?slug=${c.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between px-3 py-2.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-secondary)] transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#70D6B0]" />
                          <span className="text-sm font-medium">{c.title}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-[var(--text-muted)]">{c.category}</span>
                          <DifficultyBadge difficulty={c.difficulty} />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.keywords.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Keywords Dictionary
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {results.keywords.map((k, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg cm-elevated">
                        <div className="flex items-center justify-between mb-1">
                          <code className="text-xs font-semibold text-[#A78BFA]">{k.keyword}</code>
                          <LangBadge language={k.language} />
                        </div>
                        <p className="text-xs text-[var(--text-secondary)]">{k.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {results.lessons.length === 0 &&
                results.debugging.length === 0 &&
                results.challenges.length === 0 &&
                results.keywords.length === 0 && (
                  <p className="text-sm text-[var(--text-muted)] text-center py-6">
                    No matching items found.
                  </p>
                )}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
