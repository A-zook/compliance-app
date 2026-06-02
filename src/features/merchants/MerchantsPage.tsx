import { useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { SeverityBadge, StatusBadge } from '../../components/ui';
import { MERCHANTS } from '../../data/mockData';

export function MerchantsPage() {
  const navigate = useNavigate();
  return (
    <AppShell title="Merchant Review">
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#30363d] flex-shrink-0" style={{ background: 'var(--bg2)' }}>
          <input placeholder="Search merchant name, ID..." className="px-2.5 py-1.5 text-xs rounded-md outline-none text-[#e6edf3] w-56" style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }} />
          {['All Statuses', 'All Regions', 'All Risk Levels'].map((l) => (
            <select key={l} className="px-2 py-1.5 text-xs rounded-md cursor-pointer text-[#8b949e] outline-none" style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}>
              <option>{l}</option>
            </select>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto">
          <table className="w-full border-collapse">
            <thead className="sticky top-0" style={{ background: 'var(--bg2)', zIndex: 10 }}>
              <tr>
                {['Merchant', 'Jurisdiction', 'Business Type', 'Onboarded', 'Risk Level', 'Review Status', 'Open Cases', 'Documents'].map((h) => (
                  <th key={h} className="px-3 py-2 text-left text-[11px] font-semibold text-[#656d76] uppercase tracking-wider border-b border-[#30363d]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MERCHANTS.map((m) => (
                <tr key={m.id} className="border-b border-[#30363d] cursor-pointer hover:bg-[#1c2128]" onClick={() => navigate(`/app/merchants/${m.id}`)}>
                  <td className="px-3 py-2">
                    <div className="text-xs font-semibold text-[#e6edf3]">{m.name}</div>
                    <div className="text-[11px] text-[#656d76] font-mono">MID: {m.mid}</div>
                  </td>
                  <td className="px-3 py-2 text-xs">{m.countryCode} {m.country}</td>
                  <td className="px-3 py-2 text-xs text-[#8b949e]">{m.businessType}</td>
                  <td className="px-3 py-2 text-xs text-[#656d76]">{m.onboardedDate}</td>
                  <td className="px-3 py-2"><SeverityBadge severity={m.riskLevel} /></td>
                  <td className="px-3 py-2"><StatusBadge status={m.reviewStatus} /></td>
                  <td className="px-3 py-2 text-xs font-semibold" style={{ color: m.openCases > 1 ? 'var(--red)' : m.openCases === 1 ? 'var(--amber)' : 'var(--text3)' }}>{m.openCases}</td>
                  <td className="px-3 py-2 text-[11px]">
                    {m.docsMismatch ? <span className="text-red-400">Mismatch</span>
                      : m.docsMissing ? <span className="text-red-400">{m.docsMissing} missing</span>
                      : m.docsComplete ? <span className="text-green-400">Complete</span>
                      : <span className="text-[#656d76]">Not started</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
