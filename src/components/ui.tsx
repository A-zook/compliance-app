import { type ReactNode } from 'react';
import type { Severity, CaseStatus, DocStatus } from '../types';

// ─── Severity Badge ───────────────────────────────────────────────
const SEV_STYLES: Record<Severity, string> = {
  critical: 'bg-red-950/40 text-red-400 border border-red-400/20',
  high: 'bg-orange-950/40 text-orange-400 border border-orange-400/20',
  medium: 'bg-amber-950/40 text-amber-400 border border-amber-400/20',
  low: 'bg-green-950/40 text-green-400 border border-green-400/20',
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold ${SEV_STYLES[severity]}`}>
      {severity.charAt(0).toUpperCase() + severity.slice(1)}
    </span>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────
const STATUS_STYLES: Record<CaseStatus, string> = {
  new: 'bg-[#21262d] text-[#8b949e] border border-[#444c56]',
  review: 'bg-blue-950/40 text-blue-400 border border-blue-400/20',
  escalated: 'bg-purple-950/40 text-purple-400 border border-purple-400/20',
  waiting: 'bg-amber-950/40 text-amber-400 border border-amber-400/20',
  approved: 'bg-green-950/40 text-green-400 border border-green-400/20',
  rejected: 'bg-red-950/40 text-red-400 border border-red-400/20',
  fp: 'bg-[#21262d] text-[#656d76] border border-[#30363d]',
};

const STATUS_LABELS: Record<CaseStatus, string> = {
  new: 'New',
  review: 'In Review',
  escalated: 'Escalated',
  waiting: 'Needs Info',
  approved: 'Approved',
  rejected: 'Rejected',
  fp: 'False Positive',
};

export function StatusBadge({ status }: { status: CaseStatus }) {
  return (
    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold ${STATUS_STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

// ─── Doc Status Badge ─────────────────────────────────────────────
const DOC_STYLES: Record<DocStatus, string> = {
  pending: 'bg-amber-950/40 text-amber-400 border border-amber-400/20',
  verified: 'bg-green-950/40 text-green-400 border border-green-400/20',
  mismatch: 'bg-red-950/40 text-red-400 border border-red-400/20',
  rejected: 'bg-red-950/40 text-red-400 border border-red-400/20',
  missing: 'bg-[#21262d] text-[#8b949e] border border-[#444c56]',
};

const DOC_LABELS: Record<DocStatus, string> = {
  pending: 'Pending Review',
  verified: 'Verified',
  mismatch: 'Mismatch',
  rejected: 'Rejected',
  missing: 'Not Submitted',
};

export function DocStatusBadge({ status }: { status: DocStatus }) {
  return (
    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold ${DOC_STYLES[status]}`}>
      {DOC_LABELS[status]}
    </span>
  );
}

// ─── Risk Score Bar ───────────────────────────────────────────────
export function RiskScoreBar({ score }: { score: number }) {
  const color = score >= 75 ? 'var(--red)' : score >= 50 ? 'var(--amber)' : 'var(--green)';
  const textColor = score >= 75 ? 'text-red-400' : score >= 50 ? 'text-amber-400' : 'text-green-400';
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1 rounded-full bg-[#30363d] overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${score}%`, background: color }} />
      </div>
      <span className={`text-xs font-bold min-w-[24px] text-right ${textColor}`}>{score}</span>
    </div>
  );
}

// ─── Analyst Avatar ───────────────────────────────────────────────
const AVATAR_COLORS: Record<string, string> = {
  AC: 'bg-purple-950/40 border-purple-400/40 text-purple-400',
  SM: 'bg-green-950/40 border-green-400/40 text-green-400',
  JO: 'bg-blue-950/40 border-blue-400/40 text-blue-400',
  LK: 'bg-purple-950/40 border-purple-400/40 text-purple-400',
};

export function AnalystAvatar({ initials, size = 'sm' }: { initials: string; size?: 'sm' | 'md' | 'lg' }) {
  const sz = size === 'lg' ? 'w-10 h-10 text-sm' : size === 'md' ? 'w-7 h-7 text-xs' : 'w-6 h-6 text-[10px]';
  const cls = AVATAR_COLORS[initials] || 'bg-[#21262d] border-[#444c56] text-[#8b949e]';
  return (
    <div className={`${sz} ${cls} rounded-full border flex items-center justify-center font-bold flex-shrink-0`}>
      {initials}
    </div>
  );
}

// ─── Button ───────────────────────────────────────────────────────
type BtnVariant = 'ghost' | 'primary' | 'danger' | 'success' | 'warning';
const BTN_STYLES: Record<BtnVariant, string> = {
  ghost: 'bg-transparent border-[#444c56] text-[#8b949e] hover:bg-[#21262d] hover:text-[#e6edf3]',
  primary: 'bg-[#1f6feb] border-[#388bfd] text-white hover:bg-[#388bfd]',
  danger: 'bg-red-950/40 border-red-400/40 text-red-400 hover:bg-red-950/60',
  success: 'bg-green-950/40 border-green-400/40 text-green-400 hover:bg-green-950/60',
  warning: 'bg-amber-950/40 border-amber-400/40 text-amber-400 hover:bg-amber-950/60',
};

interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  children: ReactNode;
  fullWidth?: boolean;
}

export function Button({ variant = 'ghost', children, fullWidth, className = '', ...props }: BtnProps) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-all cursor-pointer whitespace-nowrap ${BTN_STYLES[variant]} ${fullWidth ? 'w-full justify-center' : ''} ${className}`}
    >
      {children}
    </button>
  );
}

// ─── Section Title ────────────────────────────────────────────────
export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="text-[11px] font-semibold text-[#656d76] uppercase tracking-widest mb-2.5">
      {children}
    </div>
  );
}

// ─── KV Row ───────────────────────────────────────────────────────
export function KVRow({ label, value, valueClass = '' }: { label: string; value: ReactNode; valueClass?: string }) {
  return (
    <div className="flex justify-between items-center py-1 text-xs">
      <span className="text-[#656d76]">{label}</span>
      <span className={`text-[#e6edf3] font-medium text-right ${valueClass}`}>{value}</span>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────
export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex items-center justify-center py-16 text-[#656d76] text-sm">{message}</div>
  );
}

// ─── Flag Dot ─────────────────────────────────────────────────────
export function FlagDot({ color }: { color: string }) {
  return <span className="w-2 h-2 rounded-full inline-block flex-shrink-0" style={{ background: color }} />;
}

// ─── Info Badge ───────────────────────────────────────────────────
export function InfoBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold bg-blue-950/40 text-blue-400 border border-blue-400/20">
      {children}
    </span>
  );
}
