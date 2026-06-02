import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { SeverityBadge, StatusBadge, KVRow, SectionTitle, Button } from '../../components/ui';
import { MERCHANTS, CASES } from '../../data/mockData';

export function MerchantDetailPage() {
  const { merchantId } = useParams<{ merchantId: string }>();
  const navigate = useNavigate();
  const merchant = MERCHANTS.find((m) => m.id === merchantId) || MERCHANTS[0];
  const linkedCases = CASES.filter((c) => c.merchantId === merchant.id);

  return (
    <AppShell
      title={`Merchant — ${merchant.name}`}
      actions={
        <button onClick={() => navigate('/app/merchants')} className="flex items-center gap-1 text-xs text-[#8b949e] hover:text-[#e6edf3] cursor-pointer">
          <ArrowLeft size={13} /> Back to Merchants
        </button>
      }
    >
      <div className="flex h-full overflow-hidden">
        {/* Main */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* Header */}
          <div className="rounded-lg border border-[#30363d] p-4 mb-4" style={{ background: 'var(--bg2)' }}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono text-[#656d76]">MID: {merchant.mid}</span>
                  <SeverityBadge severity={merchant.riskLevel} />
                  <StatusBadge status={merchant.reviewStatus} />
                </div>
                <h1 className="text-xl font-bold text-[#e6edf3] mb-1">{merchant.name}</h1>
                <p className="text-xs text-[#656d76]">{merchant.countryCode} {merchant.country} · {merchant.businessType}</p>
              </div>
              <Button variant="ghost" onClick={() => linkedCases[0] && navigate(`/app/cases/${linkedCases[0].id}`)}>
                <ExternalLink size={12} /> Open Case
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Business Identity */}
            <div className="rounded-lg border border-[#30363d] p-4" style={{ background: 'var(--bg2)' }}>
              <SectionTitle>Business Identity</SectionTitle>
              <KVRow label="Registered Name" value={merchant.name} />
              <KVRow label="Company Number" value={<span className="font-mono">{merchant.regNumber}</span>} />
              <KVRow label="Incorporation Date" value={merchant.incorporationDate} />
              <KVRow label="Business Type" value={merchant.businessType} />
              <KVRow label="Onboarded" value={merchant.onboardedDate} />
            </div>

            {/* Directors */}
            <div className="rounded-lg border border-[#30363d] p-4" style={{ background: 'var(--bg2)' }}>
              <SectionTitle>Ownership & Directors</SectionTitle>
              <div className="p-2.5 rounded border border-[#30363d] mb-2" style={{ background: 'var(--bg3)' }}>
                <div className="text-xs font-semibold text-[#e6edf3]">{merchant.director}</div>
                <div className="text-[11px] text-[#656d76] mt-0.5">Primary Director / Beneficial Owner</div>
              </div>
              <KVRow label="Operating Markets" value={merchant.operatingMarkets.join(', ')} />
              <KVRow label="Jurisdiction" value={`${merchant.countryCode} ${merchant.country}`} />
            </div>

            {/* Document Status */}
            <div className="rounded-lg border border-[#30363d] p-4" style={{ background: 'var(--bg2)' }}>
              <SectionTitle>Document Completeness</SectionTitle>
              {[
                { label: 'Certificate of Incorporation', done: true },
                { label: 'Beneficial Ownership Declaration', done: !merchant.docsMismatch, mismatch: merchant.docsMismatch },
                { label: 'Director ID / Passport', done: !(merchant.docsMissing && merchant.docsMissing > 1) },
                { label: 'Bank Statement (6 months)', done: merchant.docsComplete },
              ].map((d) => (
                <div key={d.label} className="flex items-center gap-2 py-1.5 text-xs border-b border-[#30363d] last:border-0">
                  <span style={{ color: d.mismatch ? 'var(--amber)' : d.done ? 'var(--green)' : 'var(--text3)' }}>
                    {d.mismatch ? '⚠' : d.done ? '✓' : '○'}
                  </span>
                  <span className={d.done ? 'text-[#e6edf3]' : 'text-[#656d76]'}>{d.label}</span>
                  {d.mismatch && <span className="ml-auto text-amber-400 text-[11px]">Mismatch</span>}
                  {!d.done && !d.mismatch && <span className="ml-auto text-[#656d76] text-[11px]">Missing</span>}
                </div>
              ))}
            </div>

            {/* Linked Cases */}
            <div className="rounded-lg border border-[#30363d] p-4" style={{ background: 'var(--bg2)' }}>
              <SectionTitle>Linked Cases ({linkedCases.length})</SectionTitle>
              {linkedCases.length === 0 ? (
                <p className="text-xs text-[#656d76]">No active cases.</p>
              ) : (
                linkedCases.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between py-2 border-b border-[#30363d] last:border-0 cursor-pointer hover:bg-[#1c2128] -mx-1 px-1 rounded"
                    onClick={() => navigate(`/app/cases/${c.id}`)}
                  >
                    <div>
                      <span className="font-mono text-xs text-blue-400">{c.id}</span>
                      <span className="text-xs text-[#8b949e] ml-2">{c.caseType}</span>
                    </div>
                    <StatusBadge status={c.status} />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
