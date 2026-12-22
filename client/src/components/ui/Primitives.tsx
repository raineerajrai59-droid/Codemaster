import React, { useEffect } from 'react';
import { Loader2, X } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'cyan';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40 active:translate-y-[0.5px]';

  const variants: Record<string, string> = {
    primary:
      'bg-[#6488FF] text-white hover:bg-[#5277F2] shadow-sm shadow-[#6488FF]/15',
    cyan:
      'bg-[#70D6B0] text-[#101114] font-semibold hover:bg-[#5EC8A1]',
    secondary:
      'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-secondary)]',
    outline:
      'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]',
    ghost:
      'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]',
    danger:
      'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
  };

  const sizes: Record<string, string> = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-sm px-5 py-2.5'
  };

  return (
    <button
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
      {children}
    </button>
  );
}

export function Card({
  children,
  className = '',
  hover = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { hover?: boolean }) {
  return (
    <div
      className={`cm-surface rounded-xl p-5 ${
        hover
          ? 'transition-colors duration-150 hover:border-[var(--border-strong)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function Badge({
  children,
  tone = 'slate',
  className = ''
}: {
  children: React.ReactNode;
  tone?: 'slate' | 'purple' | 'blue' | 'cyan' | 'emerald' | 'amber' | 'rose';
  className?: string;
}) {
  const tones: Record<string, string> = {
    slate: 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
    purple: 'bg-[#A78BFA]/12 text-[var(--accent-violet)] border-[#A78BFA]/30',
    blue: 'bg-[#6488FF]/12 text-[var(--accent-blue)] border-[#6488FF]/30',
    cyan: 'bg-[#70D6B0]/12 text-[var(--accent-mint)] border-[#70D6B0]/35',
    emerald: 'bg-[#70D6B0]/12 text-[var(--accent-mint)] border-[#70D6B0]/35',
    amber: 'bg-[#F0A36B]/14 text-[var(--accent-orange)] border-[#F0A36B]/35',
    rose: 'bg-[#F87171]/12 text-[var(--accent-red)] border-[#F87171]/35'
  };
  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md border ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function LangBadge({ language }: { language: string }) {
  const normalized = language.toLowerCase();
  if (normalized === 'java') return <Badge tone="amber">Java</Badge>;
  if (normalized === 'python') return <Badge tone="blue">Python</Badge>;
  return <Badge tone="cyan">C</Badge>;
}

export function DifficultyBadge({ difficulty }: { difficulty: string }) {
  if (difficulty === 'Beginner' || difficulty === 'Easy') return <Badge tone="emerald">{difficulty}</Badge>;
  if (difficulty === 'Intermediate' || difficulty === 'Medium') return <Badge tone="amber">{difficulty}</Badge>;
  return <Badge tone="purple">{difficulty}</Badge>;
}

export function ProgressBar({
  value,
  max = 100,
  colorClass = 'bg-[#6488FF]'
}: {
  value: number;
  max?: number;
  colorClass?: string;
}) {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  return (
    <div className="w-full h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
      <div
        className={`h-full rounded-full ${colorClass} transition-all duration-300`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Skeleton({ className = 'h-4 w-full' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-[var(--border-subtle)]/60 ${className}`} />;
}

export function Spinner({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3 text-[var(--text-muted)]">
      <Loader2 className="w-5 h-5 animate-spin text-[#6488FF]" />
      <span className="text-xs font-mono tracking-wide">{label}</span>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  maxWidth = 'max-w-2xl'
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`cm-surface w-full ${maxWidth} rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col`}>
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
