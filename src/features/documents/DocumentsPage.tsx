import { useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { DocStatusBadge, Button } from '../../components/ui';
import { DOCUMENTS } from '../../data/mockData';
import { useUIStore } from '../../stores/uiStore';
import { ConfirmModal } from '../../components/ConfirmModal';
import type { DocumentRecord } from '../../types';

export function DocumentsPage() {
  const [selectedDoc, setSelectedDoc] = useState<DocumentRecord>(DOCUMENTS[0]);
  const { activeModal, setModal } = useUIStore();

  const qualityColor = (q: number) => q >= 80 ? 'text-green-400' : q >= 60 ? 'text-amber-400' : 'text-red-400';
  const qualityLabel = (q: number) => q >= 80 ? 'High' : q >= 60 ? 'Medium' : 'Low';

  return (
    <AppShell title="Document Review">
      <div className="flex h-full overflow-hidden">
        {/* Left: doc list */}
        <div className="flex-1 flex flex-col overflow-hidden border-r border-[#30363d]">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#30363d] flex-shrink-0" style={{ background: 'var(--bg2)' }}>
            <input placeholder="Search document name, merchant..." className="px-2.5 py-1.5 text-xs rounded-md outline-none text-[#e6edf3] w-56" style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }} />
            {['All Types', 'All Statuses'].map((l) => (
              <select key={l} className="px-2 py-1.5 text-xs rounded-md cursor-pointer text-[#8b949e] outline-none" style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}>
                <option>{l}</option>
              </select>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto">
            <table className="w-full border-collapse">
              <thead className="sticky top-0" style={{ background: 'var(--bg2)', zIndex: 10 }}>
                <tr>
                  {['Document', 'Merchant', 'Type', 'Uploaded', 'Quality', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="px-3 py-2 text-left text-[11px] font-semibold text-[#656d76] uppercase tracking-wider border-b border-[#30363d]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DOCUMENTS.map((doc) => (
                  <tr
                    key={doc.id}
                    className={`border-b border-[#30363d] cursor-pointer transition-colors ${selectedDoc.id === doc.id ? 'bg-blue-950/20' : 'hover:bg-[#1c2128]'}`}
                    onClick={() => setSelectedDoc(doc)}
                  >
                    <td className="px-3 py-2">
                      <div className="text-xs font-semibold text-[#e6edf3]">{doc.filename}</div>
                      <div className="text-[11px] text-[#656d76]">{doc.sizeMb} MB · {doc.fileType}</div>
                    </td>
                    <td className="px-3 py-2 text-xs text-[#8b949e]">{doc.merchantName}</td>
                    <td className="px-3 py-2 text-xs text-[#8b949e]">{doc.docType}</td>
                    <td className="px-3 py-2 text-[11.5px] text-[#656d76]">{doc.uploadedAt}</td>
                    <td className={`px-3 py-2 text-xs font-semibold ${qualityColor(doc.extractionQuality)}`}>{qualityLabel(doc.extractionQuality)}</td>
                    <td className="px-3 py-2"><DocStatusBadge status={doc.status} /></td>
                    <td className="px-3 py-2"><Button variant="ghost">Review</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: doc detail */}
        <div className="w-[300px] min-w-[300px] overflow-y-auto" style={{ background: 'var(--bg2)' }}>
          <div className="p-3.5 border-b border-[#30363d]">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs font-semibold text-[#e6edf3] mb-0.5">Document Review</div>
                <div className="text-[11px] text-[#656d76] break-all">{selectedDoc.filename}</div>
              </div>
              <DocStatusBadge status={selectedDoc.status} />
            </div>
          </div>

          <div className="p-3.5 border-b border-[#30363d]">
            <div className="text-[11px] font-semibold text-[#656d76] uppercase tracking-wider mb-2">File Metadata</div>
            {[
              ['File Type', selectedDoc.fileType],
              ['Size', `${selectedDoc.sizeMb} MB`],
              ['Uploaded', selectedDoc.uploadedAt],
              ['Extraction Quality', `${selectedDoc.extractionQuality}%`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1 text-xs">
                <span className="text-[#656d76]">{k}</span>
                <span className={`text-[#e6edf3] font-medium ${k === 'Extraction Quality' ? qualityColor(selectedDoc.extractionQuality) : ''}`}>{v}</span>
              </div>
            ))}
          </div>

          {selectedDoc.mismatches && selectedDoc.mismatches.length > 0 && (
            <div className="p-3.5 border-b border-[#30363d]">
              <div className="text-[11px] font-semibold text-[#656d76] uppercase tracking-wider mb-2">Field Comparison</div>
              {selectedDoc.mismatches.map((m) => (
                <div key={m.field} className="mb-2 p-2.5 rounded border border-red-400/20 text-xs" style={{ background: 'var(--red-bg, rgba(248,81,73,0.05))' }}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-[#656d76]">{m.field}</span>
                    <span className="px-1.5 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-400/20 text-[10px] font-semibold">Mismatch</span>
                  </div>
                  <div className="text-[#8b949e]">Submitted: <strong className="text-[#e6edf3]">{m.submitted}</strong></div>
                  <div className="text-[#8b949e]">Expected: <strong className="text-[#e6edf3]">{m.expected}</strong></div>
                </div>
              ))}
              <p className="text-[11px] text-[#656d76] leading-relaxed">Document mismatch detected between submitted registration name and merchant profile. Request re-upload or clarification from merchant.</p>
            </div>
          )}

          <div className="p-3.5 flex flex-col gap-2">
            <Button variant="danger" fullWidth onClick={() => setModal('reject')}>Reject — Request Reupload</Button>
            <Button variant="success" fullWidth>Accept with Notation</Button>
            <Button variant="ghost" fullWidth>Flag for Manual Verification</Button>
          </div>
        </div>
      </div>
      <ConfirmModal modalId={activeModal} onClose={() => setModal(null)} />
    </AppShell>
  );
}
