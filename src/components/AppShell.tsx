import { type ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Bell, Folder, Building2, FileText,
  ShieldAlert, Users, Settings, Download, Dot
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { AnalystAvatar } from './ui';

interface NavItem {
  label: string;
  path: string;
  icon: ReactNode;
  badge?: { count: number; color: 'red' | 'amber' | 'blue' };
}

const NAV: NavItem[] = [
  { label: 'Overview', path: '/app', icon: <LayoutDashboard size={14} /> },
  { label: 'Alert Queue', path: '/app/alerts', icon: <Bell size={14} />, badge: { count: 14, color: 'red' } },
  { label: 'Cases', path: '/app/cases', icon: <Folder size={14} />, badge: { count: 7, color: 'amber' } },
];

const REVIEW_NAV: NavItem[] = [
  { label: 'Merchants', path: '/app/merchants', icon: <Building2 size={14} /> },
  { label: 'Documents', path: '/app/documents', icon: <FileText size={14} />, badge: { count: 5, color: 'amber' } },
  { label: 'Risk Screening', path: '/app/risk-screening', icon: <ShieldAlert size={14} /> },
];

const ADMIN_NAV: NavItem[] = [
  { label: 'Team Workload', path: '/app/team', icon: <Users size={14} /> },
  { label: 'Settings', path: '/app/settings', icon: <Settings size={14} /> },
];

const BADGE_COLORS = {
  red: 'bg-red-500',
  amber: 'bg-amber-500',
  blue: 'bg-blue-500',
};

function NavSection({ label, items }: { label: string; items: NavItem[] }) {
  return (
    <div className="py-2 border-b border-[#30363d]">
      <div className="px-4 py-1 text-[10px] font-semibold text-[#656d76] uppercase tracking-widest">{label}</div>
      {items.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/app'}
          className={({ isActive }) =>
            `flex items-center gap-2 px-3.5 py-1.5 text-xs cursor-pointer transition-all border-l-2 ${
              isActive
                ? 'bg-blue-950/30 text-blue-400 border-l-blue-400'
                : 'text-[#8b949e] border-l-transparent hover:bg-[#1c2128] hover:text-[#e6edf3]'
            }`
          }
        >
          {item.icon}
          <span className="flex-1">{item.label}</span>
          {item.badge && (
            <span className={`${BADGE_COLORS[item.badge.color]} text-white text-[10px] font-semibold rounded-full px-1.5 py-0.5 min-w-[18px] text-center`}>
              {item.badge.count}
            </span>
          )}
        </NavLink>
      ))}
    </div>
  );
}

interface Props {
  children: ReactNode;
  title: string;
  actions?: ReactNode;
}

export function AppShell({ children, title, actions }: Props) {
  const { currentUser, logout } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
      {/* Sidebar */}
      <nav className="w-[220px] min-w-[220px] flex flex-col overflow-hidden" style={{ background: 'var(--bg2)', borderRight: '1px solid var(--border)' }}>
        {/* Brand */}
        <div className="px-4 py-3 border-b border-[#30363d] flex items-center gap-2.5">
          <div className="w-7 h-7 bg-[#1f6feb] rounded-md flex items-center justify-center flex-shrink-0">
            <ShieldAlert size={15} color="white" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-[#e6edf3]">Passpoint</div>
            <div className="text-[10px] text-[#656d76] tracking-wide">Compliance Console</div>
          </div>
        </div>

        <NavSection label="Operations" items={NAV} />
        <NavSection label="Review" items={REVIEW_NAV} />
        <NavSection label="Admin" items={ADMIN_NAV} />

        {/* User */}
        <div className="mt-auto p-3 border-t border-[#30363d] flex items-center gap-2.5">
          <AnalystAvatar initials={currentUser?.initials || 'AC'} size="md" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-[#e6edf3] truncate">{currentUser?.name}</div>
            <div className="text-[10px] text-[#656d76]">{currentUser?.role}</div>
          </div>
          <button onClick={() => { logout(); navigate('/login'); }} className="text-[#656d76] hover:text-[#e6edf3] cursor-pointer">
            <Settings size={13} />
          </button>
        </div>
      </nav>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <div className="h-11 border-b border-[#30363d] flex items-center px-5 gap-3 flex-shrink-0" style={{ background: 'var(--bg2)' }}>
          <span className="text-sm font-semibold text-[#e6edf3]">{title}</span>
          <div className="ml-auto flex items-center gap-2">
            {actions}
            <button className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs border border-[#444c56] text-[#8b949e] hover:bg-[#21262d] cursor-pointer">
              <Download size={12} />
              Export Report
            </button>
            <div className="flex items-center gap-1.5 text-[11px] text-[#656d76]">
              <Dot size={16} className="text-green-400" />
              Live
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
