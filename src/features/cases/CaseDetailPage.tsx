import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, ArrowUpCircle, Info, UserPlus } from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { SeverityBadge, StatusBadge, KVRow, SectionTitle, Button, AnalystAvatar } from '../../components/ui';
import { ConfirmModal } from '../../components/ConfirmModal';
import { CASES, CASE_NOTES, AUDIT_TIMELINE } from '../../data/mockData';
import { useUIStore } from '../../stores/uiStore';

export function CaseDetailPage() {
  const { caseId } = useParams<{ caseId: string }>();
  const navigate = useNavigate();
  const { activeModal, setModal } = useUIStore();
  const [note, setNote] = useState('');

  const caseData = CASES.find((c) => c.id === caseId) || CASES[0];

  return (
    <AppShell
      title={`Case Detail — ${caseData.id}`}
      actions={
        <button onClick={() => navigate('/app/cases')} className="flex items-center gap-1 text-xs text-[#8b949e] hover:text-[#e6edf3] cursor-pointer">
          <ArrowLeft size={13} /> Back to Cases
        </button>
      }
    >
      <div className="flex h-full overflow-hidden">
        {/* LEFT: Main content */}
        <div className="flex-1 overflow-y-auto border-r border-[#30363d]">
          {/* Case header */}
          <div className="p-4 border-b border-[#30363d]" style={{ background: 'var(--bg2)' }}>
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-mono text-xs text-blue-400">{caseData.id}</span>
                  <SeverityBadge severity={caseData.severity} />
                  <StatusBadge status={caseData.status} />
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] text-blue-400 border border-blue-400/30" style={{ background: 'rgba(56,139,253,0.1)' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    Under Active Review
                  </span>
                </div>
                <div className="text-xl font-bold text-[#e6edf3] mb-1">{caseData.merchantName}</div>
                <div className="text-xs text-[#656d76]">
                  {caseData.caseType} · {caseData.country} · Assigned to <strong className="text-[#8b949e]">{caseData.analyst || 'Unassigned'}</strong>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-[11px] text-[#656d76]">Risk Score</div>
                <div className="text-3xl font-bold leading-none" style={{ color: caseData.riskScore >= 75 ? 'var(--red)' : caseData.riskScore >= 50 ? 'var(--amber)' : 'var(--green)' }}>
                  {caseData.riskScore}
                </div>
                <div className="text-[10px] text-[#656d76]">out of 100</div>
              </div>
            </div>
          </div>

          {/* Risk indicators */}
          <div className="p-4 border-b border-[#30363d]">
            <SectionTitle>Risk Indicators</SectionTitle>
            <div className="bg-red-950/20 border border-red-400/20 rounded-md px-3 py-2 flex items-start gap-2 text-xs text-red-400 mb-3">
              <Info size={13} className="flex-shrink-0 mt-0.5" />
              Potential OFAC sanctions list match detected. Confidence: 87%. Senior reviewer confirmation required before proceeding.
            </div>
            <div className="bg-amber-950/20 border border-amber-400/20 rounded-md px-3 py-2 flex items-start gap-2 text-xs text-amber-400 mb-3">
              <Info size={13} className="flex-shrink-0 mt-0.5" />
              Ownership structure includes undisclosed beneficial owner with &gt;25% shareholding. Documentation is incomplete.
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { label: 'Sanctions Match — OFAC SDN List', color: 'var(--red)', border: 'border-red-400/20' },
                { label: 'Undisclosed Beneficial Owner', color: 'var(--red)', border: 'border-red-400/20' },
                { label: 'High-Risk Jurisdiction (offshore)', color: 'var(--orange)', border: 'border-orange-400/20' },
                { label: 'Transaction Velocity Anomaly', color: 'var(--orange)', border: 'border-orange-400/20' },
                { label: 'Director PEP Relationship', color: 'var(--amber)', border: 'border-amber-400/20' },
                { label: 'ID Verification Passed', color: 'var(--green)', border: 'border-[#30363d]' },
              ].map((r) => (
                <div key={r.label} className={`flex items-center gap-2 p-2 rounded border ${r.border}`} style={{ background: 'var(--bg3)' }}>
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: r.color }} />
                  {r.label}
                </div>
              ))}
            </div>
          </div>

          {/* Merchant snapshot */}
          <div className="p-4 border-b border-[#30363d]">
            <SectionTitle>Merchant Profile Snapshot</SectionTitle>
            <div className="grid grid-cols-2 gap-x-6">
              <KVRow label="Registered Name" value={caseData.merchantName} />
              <KVRow label="Company No." value={<span className="font-mono">GB-11847302</span>} />
              <KVRow label="Jurisdiction" value="United Kingdom" />
              <KVRow label="Incorporation" value="2019-03-14" />
              <KVRow label="Business Type" value="Payment Processor" />
              <KVRow label="Operating Markets" value="UK, AE, NG" />
              <KVRow label="Primary Director" value="Viktor Rasmussen" />
              <KVRow label="Onboarding Date" value="2024-11-02" />
            </div>
          </div>

          {/* Documents */}
          <div className="p-4 border-b border-[#30363d]">
            <SectionTitle>Verification Documents ({caseData.docsTotal - caseData.docsPending} of {caseData.docsTotal} complete)</SectionTitle>
            <div className="flex flex-col gap-1.5">
              {[
                { name: 'Certificate of Incorporation', icon: '✓', color: 'var(--green)', borderColor: 'border-[#30363d]', badge: 'Verified', badgeCls: 'bg-green-950/40 text-green-400 border-green-400/20' },
                { name: 'Beneficial Ownership Declaration', icon: '✗', color: 'var(--red)', borderColor: 'border-red-400/20', badge: 'Mismatch', badgeCls: 'bg-red-950/40 text-red-400 border-red-400/20', note: '— Name mismatch detected' },
                { name: 'Director Passport (Viktor Rasmussen)', icon: '!', color: 'var(--amber)', borderColor: 'border-amber-400/20', badge: 'Pending Review', badgeCls: 'bg-amber-950/40 text-amber-400 border-amber-400/20' },
                { name: 'Bank Statement (last 6 months)', icon: '○', color: 'var(--text3)', borderColor: 'border-[#30363d]', badge: 'Not Submitted', badgeCls: 'bg-[#21262d] text-[#656d76] border-[#444c56]' },
              ].map((d) => (
                <div key={d.name} className={`flex items-center gap-2.5 p-2 rounded border ${d.borderColor}`} style={{ background: 'var(--bg3)' }}>
                  <span className="text-xs font-bold" style={{ color: d.color }}>{d.icon}</span>
                  <span className="flex-1 text-xs">{d.name}{d.note && <span className="text-red-400 ml-1">{d.note}</span>}</span>
                  <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold border ${d.badgeCls}`}>{d.badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Linked alerts */}
          <div className="p-4 border-b border-[#30363d]">
            <SectionTitle>Linked Alerts</SectionTitle>
            <div className="flex flex-col gap-1.5">
              {caseData.linkedAlerts.map((alertId, i) => (
                <div key={alertId} className="flex items-center justify-between p-2 rounded border border-[#30363d] text-xs" style={{ background: 'var(--bg3)' }}>
                  <span className="font-mono text-blue-400">{alertId}</span>
                  <span className="text-[#8b949e]">{i === 0 ? 'OFAC SDN List – Nexus Payments' : i === 1 ? 'Beneficial Ownership Disclosure Fail' : 'Transaction Velocity Spike – Nov 2024'}</span>
                  <SeverityBadge severity={i === 0 ? 'critical' : i === 1 ? 'high' : 'medium'} />
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="p-4">
            <SectionTitle>Internal Notes</SectionTitle>
            {CASE_NOTES.map((n) => (
              <div key={n.id} className="mb-3 p-3 rounded border border-[#30363d]" style={{ background: 'var(--bg3)' }}>
                <div className="flex items-center gap-2 mb-1.5">
                  <AnalystAvatar initials={n.authorInitials} size="sm" />
                  <span className="text-[11px] font-semibold text-[#8b949e]">{n.authorName}</span>
                  <span className="text-[10px] text-[#656d76]">{n.timestamp} · {n.authorRole}</span>
                </div>
                <p className="text-xs text-[#e6edf3] leading-relaxed">{n.content}</p>
              </div>
            ))}
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add an internal note... (visible to review team only)"
              className="w-full p-2.5 text-xs rounded-md resize-none outline-none text-[#e6edf3] min-h-[56px]"
              style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
            />
            <div className="flex justify-end mt-1.5">
              <Button variant="ghost">Add Note</Button>
            </div>
          </div>
        </div>

        {/* RIGHT: Actions + Timeline */}
        <div className="w-[300px] min-w-[300px] overflow-y-auto" style={{ background: 'var(--bg2)' }}>
          {/* Actions */}
          <div className="m-3 p-3 rounded-lg border border-[#30363d]" style={{ background: 'var(--bg3)' }}>
            <div className="text-[11px] font-semibold text-[#656d76] uppercase tracking-wider mb-2.5">Case Actions</div>
            <div className="flex flex-col gap-1.5">
              <Button variant="success" fullWidth onClick={() => setModal('approve')}>
                <CheckCircle size={12} /> Approve & Close
              </Button>
              <Button variant="danger" fullWidth onClick={() => setModal('reject')}>
                <XCircle size={12} /> Reject Application
              </Button>
              <Button variant="warning" fullWidth onClick={() => setModal('escalate')}>
                <ArrowUpCircle size={12} /> Escalate to Senior
              </Button>
              <Button variant="ghost" fullWidth onClick={() => setModal('needsinfo')}>
                <Info size={12} /> Request More Information
              </Button>
              <Button variant="ghost" fullWidth onClick={() => setModal('assign')}>
                <UserPlus size={12} /> Reassign Case
              </Button>
            </div>
          </div>

          {/* Case meta */}
          <div className="mx-3 mb-3 p-3 rounded-lg border border-[#30363d]" style={{ background: 'var(--bg3)' }}>
            <SectionTitle>Case Details</SectionTitle>
            <KVRow label="Opened" value="2024-12-01" />
            <KVRow label="Last Updated" value={caseData.lastUpdated} />
            <KVRow label="SLA Deadline" value={caseData.dueDate} valueClass={caseData.dueDate.startsWith('Overdue') ? 'text-red-400' : 'text-amber-400'} />
            <KVRow label="Case Type" value={caseData.caseType} />
            <KVRow label="Review Level" value={<span className="text-purple-400">Enhanced DD</span>} />
            <KVRow label="Docs Pending" value={<span className="text-amber-400">{caseData.docsPending} of {caseData.docsTotal}</span>} />
          </div>

          {/* Timeline */}
          <div className="px-3 mb-2 text-[11px] font-semibold text-[#656d76] uppercase tracking-wider">Activity Timeline</div>
          <div className="px-3 pb-4">
            {AUDIT_TIMELINE.map((event, i) => (
              <div key={event.id} className="flex gap-2.5 mb-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full mt-1 flex-shrink-0" style={{ background: event.color }} />
                  {i < AUDIT_TIMELINE.length - 1 && <div className="w-px flex-1 mt-1" style={{ background: 'var(--border)' }} />}
                </div>
                <div className="flex-1 pb-1">
                  <div className="text-xs text-[#e6edf3]">{event.title}</div>
                  <div className="text-[11px] text-[#656d76] mt-0.5">{event.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ConfirmModal modalId={activeModal} onClose={() => setModal(null)} />
    </AppShell>
  );
}
