import { useNavigate } from 'react-router-dom';
import { Bell, Folder, FileText, Clock } from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { SeverityBadge, StatusBadge, RiskScoreBar, AnalystAvatar } from '../../components/ui';
import { ALERTS, ANALYSTS } from '../../data/mockData';

const CAPACITY_COLORS = [
  { max: 60, color: 'var(--green)', cls: 'text-green-400' },
  { max: 80, color: 'var(--amber)', cls: 'text-amber-400' },
  { max: 100, color: 'var(--red)', cls: 'text-red-400' },
];

function capacityColor(pct: number) {
  return CAPACITY_COLORS.find((c) => pct <= c.max) || CAPACITY_COLORS[2];
}

const CHART_DAYS = [
  { day: 'Mon', crit: 30, high: 45, med: 60 },
  { day: 'Tue', crit: 50, high: 55, med: 70 },
  { day: 'Wed', crit: 25, high: 40, med: 55 },
  { day: 'Thu', crit: 65, high: 75, med: 80 },
  { day: 'Fri', crit: 80, high: 60, med: 75 },
  { day: 'Sat', crit: 35, high: 30, med: 40 },
  { day: 'Sun', crit: 45, high: 50, med: 65 },
];

export function DashboardPage() {
  const navigate = useNavigate();

  return (
    <AppShell title="Operational Overview">
      <div className="h-full overflow-y-auto">
        {/* Metrics */}
        <div className="grid grid-cols-4 gap-3 p-4 pb-0">
          {[
            { label: 'Open Alerts', value: 14, sub: '↑ 3 since yesterday · 4 critical', icon: <Bell size={12} />, cls: 'text-red-400', path: '/app/alerts' },
            { label: 'Active Cases', value: 31, sub: '7 escalated · 9 awaiting docs', icon: <Folder size={12} />, cls: 'text-amber-400', path: '/app/cases' },
            { label: 'Pending Docs', value: 5, sub: '2 mismatch detected', icon: <FileText size={12} />, cls: 'text-blue-400', path: '/app/documents' },
            { label: 'Avg Review Time', value: '2.4h', sub: '↓ 18min vs last week', icon: <Clock size={12} />, cls: 'text-green-400', path: '/app/cases' },
          ].map((m) => (
            <div
              key={m.label}
              onClick={() => navigate(m.path)}
              className="rounded-lg p-3.5 border border-[#30363d] cursor-pointer hover:border-[#444c56] transition-colors"
              style={{ background: 'var(--bg3)' }}
            >
              <div className={`flex items-center gap-1 text-[11px] uppercase tracking-wider mb-1.5 ${m.cls}`}>
                {m.icon} {m.label}
              </div>
              <div className={`text-2xl font-bold leading-none mb-1 ${m.cls}`}>{m.value}</div>
              <div className="text-[11px] text-[#656d76]">{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-[1.6fr_1fr] gap-3 p-4 pb-0">
          {/* Alert volume chart */}
          <div className="rounded-lg border border-[#30363d] p-3.5" style={{ background: 'var(--bg2)' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold text-[#e6edf3]">Alert Volume — Last 7 Days</div>
              <div className="flex gap-3 text-[11px] text-[#656d76]">
                {[['var(--red)', 'Critical'], ['var(--amber)', 'High'], ['#388bfd', 'Medium']].map(([c, l]) => (
                  <span key={l} className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: c }} />{l}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-2.5 h-24 items-end">
              {CHART_DAYS.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="flex gap-0.5 items-end w-full h-20">
                    <div className="flex-1 rounded-t-sm" style={{ background: 'var(--red)', height: `${d.crit}%` }} />
                    <div className="flex-1 rounded-t-sm" style={{ background: 'var(--amber)', height: `${d.high}%` }} />
                    <div className="flex-1 rounded-t-sm" style={{ background: '#388bfd', height: `${d.med}%` }} />
                  </div>
                  <div className="text-[10px] text-[#656d76]">{d.day}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Queue health */}
          <div className="rounded-lg border border-[#30363d] p-3.5" style={{ background: 'var(--bg2)' }}>
            <div className="text-xs font-semibold text-[#e6edf3] mb-3">Queue Health</div>
            <div className="flex flex-col gap-2.5">
              {[
                { label: 'Unassigned Alerts', value: 6, pct: 43, color: 'var(--red)', cls: 'text-red-400' },
                { label: 'Cases Aging >48h', value: 4, pct: 29, color: 'var(--amber)', cls: 'text-amber-400' },
                { label: 'Docs Pending Review', value: 5, pct: 36, color: '#388bfd', cls: 'text-blue-400' },
                { label: 'SLA Breaches Today', value: 0, pct: 0, color: 'var(--green)', cls: 'text-green-400' },
                { label: 'Escalated Cases', value: 7, pct: 50, color: 'var(--purple)', cls: 'text-purple-400' },
              ].map((r) => (
                <div key={r.label}>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#656d76]">{r.label}</span>
                    <span className={`font-semibold ${r.cls}`}>{r.value}</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: 'var(--bg5)' }}>
                    <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: r.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent critical alerts */}
        <div className="p-4 pb-0">
          <div className="rounded-lg border border-[#30363d] overflow-hidden" style={{ background: 'var(--bg2)' }}>
            <div className="px-4 py-3 border-b border-[#30363d] flex items-center justify-between">
              <div className="text-xs font-semibold text-[#e6edf3]">Recent Critical Alerts</div>
              <button onClick={() => navigate('/app/alerts')} className="text-[11px] text-blue-400 hover:underline cursor-pointer">View All</button>
            </div>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {['Alert ID', 'Entity', 'Source', 'Severity', 'Risk Score', 'Status', 'Assigned'].map((h) => (
                    <th key={h} className="px-3 py-2 text-left text-[11px] font-semibold text-[#656d76] uppercase tracking-wider border-b border-[#30363d]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ALERTS.slice(0, 4).map((a) => (
                  <tr
                    key={a.id}
                    className="hover:bg-[#1c2128] cursor-pointer"
                    onClick={() => navigate(`/app/cases/${a.caseId}`)}
                  >
                    <td className="px-3 py-2 font-mono text-[11.5px] text-blue-400">{a.id}</td>
                    <td className="px-3 py-2">
                      <div className="text-xs font-semibold text-[#e6edf3]">{a.entity}</div>
                      <div className="text-[11px] text-[#656d76]">{a.entityType} · {a.country}</div>
                    </td>
                    <td className="px-3 py-2"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold bg-blue-950/40 text-blue-400 border border-blue-400/20">{a.source}</span></td>
                    <td className="px-3 py-2"><SeverityBadge severity={a.severity} /></td>
                    <td className="px-3 py-2"><RiskScoreBar score={a.riskScore} /></td>
                    <td className="px-3 py-2"><StatusBadge status={a.status} /></td>
                    <td className="px-3 py-2 text-xs text-[#8b949e]">{a.analyst || <span className="text-red-400">Unassigned</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Analyst workload */}
        <div className="p-4">
          <div className="rounded-lg border border-[#30363d] p-3.5" style={{ background: 'var(--bg2)' }}>
            <div className="text-xs font-semibold text-[#e6edf3] mb-3">Analyst Workload Summary</div>
            <div className="grid grid-cols-4 gap-2.5">
              {ANALYSTS.map((a) => {
                const { color, cls } = capacityColor(a.capacityPct);
                return (
                  <div key={a.id} className="text-center p-2.5 rounded-md border border-[#30363d]" style={{ background: 'var(--bg3)' }}>
                    <AnalystAvatar initials={a.initials} size="md" />
                    <div className="text-xs font-semibold text-[#e6edf3] mt-1.5">{a.name}</div>
                    <div className="text-[11px] text-[#656d76] mt-0.5">{a.openCases} cases · {a.criticalCases} critical</div>
                    <div className="h-1 rounded-full mt-2" style={{ background: 'var(--bg5)' }}>
                      <div className="h-full rounded-full" style={{ width: `${a.capacityPct}%`, background: color }} />
                    </div>
                    <div className={`text-[10px] mt-1 ${cls}`}>{a.capacityPct}% capacity</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
