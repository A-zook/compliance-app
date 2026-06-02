import { AppShell } from '../../components/AppShell';
import { SeverityBadge, Button } from '../../components/ui';
import { RISK_MATCHES } from '../../data/mockData';
import { useUIStore } from '../../stores/uiStore';
import { ConfirmModal } from '../../components/ConfirmModal';

const RISK_BREAKDOWN = [
  { label: 'Sanctions / Watchlist Exposure', score: 85, color: 'var(--red)', cls: 'text-red-400' },
  { label: 'Ownership Transparency', score: 70, color: 'var(--orange)', cls: 'text-orange-400' },
  { label: 'Geographic Risk', score: 60, color: 'var(--amber)', cls: 'text-amber-400' },
  { label: 'Transaction Behavior', score: 55, color: 'var(--amber)', cls: 'text-amber-400' },
  { label: 'Document Integrity', score: 40, color: 'var(--amber)', cls: 'text-amber-400' },
  { label: 'Identity Verification', score: 20, color: 'var(--green)', cls: 'text-green-400' },
];

export function RiskScreeningPage() {
  const { activeModal, setModal } = useUIStore();

  return (
    <AppShell title="Risk Screening">
      <div className="flex flex-col h-full overflow-y-auto">
        <div className="p-4 max-w-4xl">
          {/* Metrics */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            {[
              { label: 'Watchlist Matches', value: 3, sub: '2 OFAC · 1 EU', cls: 'text-red-400' },
              { label: 'PEP Matches', value: 2, sub: '1 confirmed · 1 possible', cls: 'text-amber-400' },
              { label: 'Adverse Media', value: 5, sub: 'Pending triage', cls: 'text-blue-400' },
              { label: 'False Positives', value: 8, sub: 'Cleared this week', cls: 'text-green-400' },
            ].map((m) => (
              <div key={m.label} className="rounded-lg p-3.5 border border-[#30363d]" style={{ background: 'var(--bg3)' }}>
                <div className={`text-[11px] uppercase tracking-wider mb-1.5 ${m.cls}`}>{m.label}</div>
                <div className={`text-2xl font-bold leading-none mb-1 ${m.cls}`}>{m.value}</div>
                <div className="text-[11px] text-[#656d76]">{m.sub}</div>
              </div>
            ))}
          </div>

          {/* Active matches */}
          <div className="rounded-lg border border-[#30363d] overflow-hidden mb-4" style={{ background: 'var(--bg2)' }}>
            <div className="px-4 py-3 border-b border-[#30363d] text-xs font-semibold text-[#e6edf3]">Active Screening Matches</div>
            <div className="p-4 flex flex-col gap-3">
              {RISK_MATCHES.map((match) => {
                const isHigh = match.severity === 'critical' || match.severity === 'high';
                const isFp = match.status === 'fp';
                return (
                  <div
                    key={match.id}
                    className="rounded-md border p-3"
                    style={{
                      background: isFp ? 'var(--bg3)' : isHigh ? 'rgba(248,81,73,0.05)' : 'rgba(227,179,65,0.05)',
                      borderColor: isFp ? 'var(--border)' : isHigh ? 'rgba(248,81,73,0.25)' : 'rgba(227,179,65,0.25)',
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <SeverityBadge severity={match.severity} />
                        <span className="text-xs font-semibold text-[#e6edf3]">{match.entity} — {match.list}</span>
                      </div>
                      <span className="font-mono text-[11px] text-[#656d76]">Confidence: {match.confidence}%</span>
                    </div>
                    <p className="text-xs text-[#8b949e] mb-2.5 leading-relaxed">{match.summary}</p>
                    <div className="flex gap-1.5 flex-wrap mb-2.5">
                      {match.rules.map((r) => (
                        <span key={r} className="px-1.5 py-0.5 rounded text-[11px] text-[#656d76] border border-[#30363d]" style={{ background: 'var(--bg4)' }}>{r}</span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {!isFp && (
                        <Button variant={isHigh ? 'danger' : 'warning'} onClick={() => setModal('escalate')}>
                          {isHigh ? 'Escalate — True Match' : 'Flag for EDD'}
                        </Button>
                      )}
                      <Button variant="ghost" onClick={() => setModal('fp')}>
                        {isFp ? 'Confirm False Positive' : 'Mark as False Positive'}
                      </Button>
                      {isFp && <Button variant="ghost">Investigate Further</Button>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Risk breakdown */}
          <div className="rounded-lg border border-[#30363d] p-4" style={{ background: 'var(--bg2)' }}>
            <div className="text-xs font-semibold text-[#e6edf3] mb-4">Risk Score Breakdown — Nexus Payments Ltd</div>
            <div className="flex flex-col gap-3">
              {RISK_BREAKDOWN.map((r) => (
                <div key={r.label} className="flex items-center gap-3">
                  <span className="text-xs text-[#656d76] w-48 flex-shrink-0">{r.label}</span>
                  <div className="flex-1 h-2 rounded-full" style={{ background: 'var(--bg5)' }}>
                    <div className="h-full rounded-full" style={{ width: `${r.score}%`, background: r.color }} />
                  </div>
                  <span className={`text-xs font-bold w-7 text-right ${r.cls}`}>{r.score}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[#30363d] flex justify-between items-center">
              <span className="text-xs text-[#656d76]">Composite Risk Score</span>
              <span className="text-2xl font-bold text-red-400">92 / 100</span>
            </div>
          </div>
        </div>
      </div>
      <ConfirmModal modalId={activeModal} onClose={() => setModal(null)} />
    </AppShell>
  );
}
