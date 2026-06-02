import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { SeverityBadge, StatusBadge, RiskScoreBar, Button } from '../../components/ui';
import { ALERTS } from '../../data/mockData';


const TABS = [
  { label: 'All', count: 14, filter: null },
  { label: 'Unassigned', count: 6, filter: 'unassigned' },
  { label: 'High Risk', count: 4, filter: 'highrisk' },
  { label: 'Needs Review', count: 3, filter: 'review' },
  { label: 'False Positive', count: 1, filter: 'fp' },
];

export function AlertsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [sevFilter, setSevFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    return ALERTS.filter((a) => {
      if (search && !a.entity.toLowerCase().includes(search.toLowerCase()) && !a.id.toLowerCase().includes(search.toLowerCase())) return false;
      if (sevFilter && a.severity !== sevFilter) return false;
      if (statusFilter && a.status !== statusFilter) return false;
      if (sourceFilter && a.source !== sourceFilter) return false;
      if (tab === 1 && a.analyst !== null) return false;
      if (tab === 2 && (a.riskScore < 70)) return false;
      if (tab === 3 && a.status !== 'review') return false;
      if (tab === 4 && a.status !== 'fp') return false;
      return true;
    });
  }, [search, sevFilter, statusFilter, sourceFilter, tab]);

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <AppShell title="Alert Queue">
      <div className="flex flex-col h-full">
        {/* Tabs */}
        <div className="flex border-b border-[#30363d] flex-shrink-0" style={{ background: 'var(--bg2)' }}>
          {TABS.map((t, i) => (
            <button
              key={t.label}
              onClick={() => setTab(i)}
              className={`px-4 py-2.5 text-xs cursor-pointer border-b-2 transition-colors ${
                tab === i ? 'text-blue-400 border-blue-400' : 'text-[#656d76] border-transparent hover:text-[#8b949e]'
              }`}
            >
              {t.label}
              <span className="ml-1.5 text-[10px] px-1 rounded" style={{ background: 'var(--bg4)' }}>{t.count}</span>
            </button>
          ))}
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#30363d] flex-shrink-0 flex-wrap" style={{ background: 'var(--bg2)' }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search entity name, alert ID..."
            className="px-2.5 py-1.5 text-xs rounded-md outline-none text-[#e6edf3] w-52"
            style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
          />
          {[
            { value: sevFilter, set: setSevFilter, label: 'All Severities', opts: ['critical', 'high', 'medium', 'low'] },
            { value: statusFilter, set: setStatusFilter, label: 'All Statuses', opts: ['new', 'review', 'escalated', 'waiting', 'fp'] },
            { value: sourceFilter, set: setSourceFilter, label: 'All Sources', opts: ['Sanctions', 'PEP Match', 'Doc Mismatch', 'AML Rule', 'Velocity', 'Geo Risk'] },
          ].map((f) => (
            <select
              key={f.label}
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              className="px-2 py-1.5 text-xs rounded-md cursor-pointer text-[#8b949e] outline-none"
              style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
            >
              <option value="">{f.label}</option>
              {f.opts.map((o) => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
            </select>
          ))}
          <Button variant="ghost" className="ml-auto">
            <Filter size={11} /> Save View
          </Button>
          {selected.size > 0 && (
            <div className="flex items-center gap-2 ml-2">
              <span className="text-[11px] text-[#8b949e]">{selected.size} selected</span>
              <Button variant="primary">Bulk Assign</Button>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto">
          <table className="w-full border-collapse">
            <thead className="sticky top-0" style={{ background: 'var(--bg2)', zIndex: 10 }}>
              <tr>
                <th className="px-3 py-2 w-8"><input type="checkbox" className="cursor-pointer accent-blue-400" /></th>
                {['Alert ID', 'Entity', 'Source', 'Severity', 'Risk Score', 'Created', 'Status', 'Assigned', ''].map((h) => (
                  <th key={h} className="px-3 py-2 text-left text-[11px] font-semibold text-[#656d76] uppercase tracking-wider border-b border-[#30363d] whitespace-nowrap cursor-pointer hover:text-[#8b949e]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr
                  key={a.id}
                  className={`border-b border-[#30363d] cursor-pointer transition-colors ${selected.has(a.id) ? 'bg-blue-950/20' : 'hover:bg-[#1c2128]'}`}
                  onClick={() => navigate(`/app/cases/${a.caseId}`)}
                >
                  <td className="px-3 py-2" onClick={(e) => { e.stopPropagation(); toggleSelect(a.id); }}>
                    <input type="checkbox" checked={selected.has(a.id)} onChange={() => {}} className="cursor-pointer accent-blue-400" />
                  </td>
                  <td className="px-3 py-2 font-mono text-[11.5px] text-blue-400">{a.id}</td>
                  <td className="px-3 py-2">
                    <div className="text-xs font-semibold text-[#e6edf3]">{a.entity}</div>
                    <div className="text-[11px] text-[#656d76]">{a.entityType} · {a.country}</div>
                  </td>
                  <td className="px-3 py-2">
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold bg-blue-950/40 text-blue-400 border border-blue-400/20">{a.source}</span>
                  </td>
                  <td className="px-3 py-2"><SeverityBadge severity={a.severity} /></td>
                  <td className="px-3 py-2"><RiskScoreBar score={a.riskScore} /></td>
                  <td className="px-3 py-2 text-[11.5px] text-[#656d76]">{a.createdAt}</td>
                  <td className="px-3 py-2"><StatusBadge status={a.status} /></td>
                  <td className="px-3 py-2 text-xs">
                    {a.analyst ? <span className="text-[#8b949e]">{a.analyst}</span> : <span className="text-red-400 text-[11px]">Unassigned</span>}
                  </td>
                  <td className="px-3 py-2">
                    <Button variant="ghost" onClick={(e) => { e.stopPropagation(); navigate(`/app/cases/${a.caseId}`); }}>Open</Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={10} className="text-center py-14 text-[#656d76] text-sm">No alerts match the current filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
