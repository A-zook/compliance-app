import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { SeverityBadge, StatusBadge, Button } from '../../components/ui';
import { CASES } from '../../data/mockData';

const TABS = [
  { label: 'All Cases', count: 31 },
  { label: 'In Review', count: 12 },
  { label: 'Escalated', count: 7 },
  { label: 'Needs Info', count: 9 },
  { label: 'Closed', count: 3 },
];

export function CasesPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState('');

  const filtered = CASES.filter((c) => {
    if (search && !c.merchantName.toLowerCase().includes(search.toLowerCase()) && !c.id.toLowerCase().includes(search.toLowerCase())) return false;
    if (tab === 1 && c.status !== 'review') return false;
    if (tab === 2 && c.status !== 'escalated') return false;
    if (tab === 3 && c.status !== 'waiting') return false;
    if (tab === 4 && !['approved', 'rejected'].includes(c.status)) return false;
    return true;
  });

  return (
    <AppShell title="Case Management">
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
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#30363d] flex-shrink-0" style={{ background: 'var(--bg2)' }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search case ID, merchant..."
            className="px-2.5 py-1.5 text-xs rounded-md outline-none text-[#e6edf3] w-56"
            style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
          />
          {['All Priorities', 'All Stages', 'All Analysts'].map((label) => (
            <select
              key={label}
              className="px-2 py-1.5 text-xs rounded-md cursor-pointer text-[#8b949e] outline-none"
              style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
            >
              <option>{label}</option>
            </select>
          ))}
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto">
          <table className="w-full border-collapse">
            <thead className="sticky top-0" style={{ background: 'var(--bg2)', zIndex: 10 }}>
              <tr>
                {['Case ID', 'Merchant / Entity', 'Stage', 'Priority', 'Assigned', 'Due / Aging', 'Last Updated', 'Actions'].map((h) => (
                  <th key={h} className="px-3 py-2 text-left text-[11px] font-semibold text-[#656d76] uppercase tracking-wider border-b border-[#30363d]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const isOverdue = c.dueDate.startsWith('Overdue');
                return (
                  <tr
                    key={c.id}
                    className="border-b border-[#30363d] cursor-pointer hover:bg-[#1c2128] transition-colors"
                    onClick={() => navigate(`/app/cases/${c.id}`)}
                  >
                    <td className="px-3 py-2 font-mono text-[11.5px] text-blue-400">{c.id}</td>
                    <td className="px-3 py-2">
                      <div className="text-xs font-semibold text-[#e6edf3]">{c.merchantName}</div>
                      <div className="text-[11px] text-[#656d76]">{c.caseType} · {c.country}</div>
                    </td>
                    <td className="px-3 py-2"><StatusBadge status={c.status} /></td>
                    <td className="px-3 py-2"><SeverityBadge severity={c.severity} /></td>
                    <td className="px-3 py-2 text-xs">
                      {c.analyst ? <span className="text-[#8b949e]">{c.analyst}</span> : <span className="text-red-400 text-[11px]">Unassigned</span>}
                    </td>
                    <td className={`px-3 py-2 text-xs font-medium ${isOverdue ? 'text-red-400' : c.dueDate.includes('3h') ? 'text-amber-400' : 'text-[#8b949e]'}`}>
                      {c.dueDate}
                    </td>
                    <td className="px-3 py-2 text-[11.5px] text-[#656d76]">{c.lastUpdated}</td>
                    <td className="px-3 py-2">
                      <Button variant="ghost" onClick={(e) => { e.stopPropagation(); navigate(`/app/cases/${c.id}`); }}>
                        {c.analyst ? 'Open' : 'Assign'}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
