import { AppShell } from '../../components/AppShell';
import { AnalystAvatar, Button } from '../../components/ui';
import { ANALYSTS } from '../../data/mockData';
import { useUIStore } from '../../stores/uiStore';
import { ConfirmModal } from '../../components/ConfirmModal';

const ROLE_LABELS: Record<string, string> = {
  analyst: 'Analyst',
  senior_reviewer: 'Senior Reviewer',
  team_lead: 'Team Lead',
  admin: 'Admin',
};

const ROLE_BADGE: Record<string, string> = {
  analyst: 'bg-blue-950/40 text-blue-400 border-blue-400/20',
  senior_reviewer: 'bg-blue-950/40 text-blue-400 border-blue-400/20',
  team_lead: 'bg-purple-950/40 text-purple-400 border-purple-400/20',
  admin: 'bg-red-950/40 text-red-400 border-red-400/20',
};

export function TeamPage() {
  const { activeModal, setModal } = useUIStore();
  const overloaded = ANALYSTS.filter((a) => a.capacityPct >= 90);

  return (
    <AppShell title="Team Workload">
      <div className="flex flex-col h-full overflow-y-auto">
        <div className="p-4">
          {/* Metrics */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            {[
              { label: 'Team Size', value: 4, sub: 'Analysts active', cls: 'text-[#e6edf3]' },
              { label: 'Overloaded', value: 1, sub: 'Sam Morris >90%', cls: 'text-amber-400' },
              { label: 'Total Open Cases', value: 31, sub: 'Across all analysts', cls: 'text-blue-400' },
              { label: 'Avg Turnaround', value: '2.4h', sub: 'Per case this week', cls: 'text-green-400' },
            ].map((m) => (
              <div key={m.label} className="rounded-lg p-3.5 border border-[#30363d]" style={{ background: 'var(--bg3)' }}>
                <div className="text-[11px] text-[#656d76] uppercase tracking-wider mb-1.5">{m.label}</div>
                <div className={`text-2xl font-bold leading-none mb-1 ${m.cls}`}>{m.value}</div>
                <div className="text-[11px] text-[#656d76]">{m.sub}</div>
              </div>
            ))}
          </div>

          {/* Analyst table */}
          <div className="rounded-lg border border-[#30363d] overflow-hidden mb-4" style={{ background: 'var(--bg2)' }}>
            <div className="px-4 py-3 border-b border-[#30363d] text-xs font-semibold text-[#e6edf3]">Analyst Workload Detail</div>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {['Analyst', 'Role', 'Open Cases', 'Critical', 'Escalated', 'Avg Review', 'Capacity', 'Actions'].map((h) => (
                    <th key={h} className="px-3 py-2 text-left text-[11px] font-semibold text-[#656d76] uppercase tracking-wider border-b border-[#30363d]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ANALYSTS.map((a) => {
                  const capColor = a.capacityPct >= 90 ? 'var(--red)' : a.capacityPct >= 70 ? 'var(--amber)' : 'var(--green)';
                  const capCls = a.capacityPct >= 90 ? 'text-red-400' : a.capacityPct >= 70 ? 'text-amber-400' : 'text-green-400';
                  const critCls = a.criticalCases >= 3 ? 'text-red-400' : a.criticalCases >= 1 ? 'text-amber-400' : 'text-green-400';
                  return (
                    <tr key={a.id} className="border-b border-[#30363d] hover:bg-[#1c2128]">
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <AnalystAvatar initials={a.initials} size="md" />
                          <div>
                            <div className="text-xs font-semibold text-[#e6edf3]">{a.name}</div>
                            <div className="text-[11px] text-[#656d76]">{a.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold border ${ROLE_BADGE[a.role]}`}>
                          {ROLE_LABELS[a.role]}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-xs font-semibold text-[#e6edf3]">{a.openCases}</td>
                      <td className={`px-3 py-2 text-xs font-semibold ${critCls}`}>{a.criticalCases}</td>
                      <td className="px-3 py-2 text-xs text-[#8b949e]">{a.escalatedCases}</td>
                      <td className="px-3 py-2 text-xs text-[#8b949e]">{a.avgReviewHours}h</td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 rounded-full" style={{ background: 'var(--bg5)' }}>
                            <div className="h-full rounded-full" style={{ width: `${a.capacityPct}%`, background: capColor }} />
                          </div>
                          <span className={`text-[11px] font-semibold ${capCls}`}>{a.capacityPct}%</span>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <Button
                          variant={a.capacityPct >= 90 ? 'warning' : 'ghost'}
                          onClick={() => setModal(a.capacityPct >= 90 ? 'reassign' : 'assign')}
                        >
                          {a.capacityPct >= 90 ? 'Redistribute' : 'Assign Case'}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Imbalance warning */}
          {overloaded.length > 0 && (
            <div className="rounded-lg border border-amber-400/25 p-4" style={{ background: 'rgba(227,179,65,0.05)' }}>
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-2">
                ⚠ Workload Imbalance Detected
              </div>
              <p className="text-xs text-[#8b949e] leading-relaxed">
                Sam Morris is operating at 92% capacity with 3 critical cases. Recommend redistributing 2–3 cases to Leila Khoury (48% capacity) or James Okafor (55% capacity) to maintain review quality and SLA compliance.
              </p>
              <Button variant="warning" className="mt-3" onClick={() => setModal('reassign')}>
                Auto-Balance Queue
              </Button>
            </div>
          )}
        </div>
      </div>
      <ConfirmModal modalId={activeModal} onClose={() => setModal(null)} />
    </AppShell>
  );
}
