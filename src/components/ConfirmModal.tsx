import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui';

interface ModalConfig {
  title: string;
  body: string;
  cta: string;
  variant: 'danger' | 'success' | 'warning' | 'primary';
  requireReason?: boolean;
}

const MODALS: Record<string, ModalConfig> = {
  approve: {
    title: 'Approve & Close Case',
    body: 'This will mark the case as Approved and close all linked alerts. The decision will be permanently recorded in the audit log with your analyst credentials.',
    cta: 'Confirm Approval',
    variant: 'success',
  },
  reject: {
    title: 'Reject Application',
    body: 'Rejecting this application will notify the merchant and permanently record your decision and rationale in the audit trail. This action cannot be undone.',
    cta: 'Confirm Rejection',
    variant: 'danger',
    requireReason: true,
  },
  escalate: {
    title: 'Escalate to Senior Reviewer',
    body: 'This case will be moved to the Senior Review queue. A notification will be sent to the Team Lead.',
    cta: 'Escalate Case',
    variant: 'warning',
    requireReason: true,
  },
  needsinfo: {
    title: 'Request More Information',
    body: 'The merchant will be notified that additional documentation is required. The case will move to "Needs Information" status.',
    cta: 'Send Request',
    variant: 'primary',
    requireReason: true,
  },
  export: {
    title: 'Export Audit Report',
    body: 'Exporting compliance reports requires confirmation. The export will be logged with your credentials, timestamp, and reason. This data is confidential.',
    cta: 'Confirm Export',
    variant: 'primary',
    requireReason: true,
  },
  fp: {
    title: 'Mark as False Positive',
    body: 'Confirming a false positive will remove this match from the active queue and record your analyst decision in the audit log.',
    cta: 'Confirm False Positive',
    variant: 'primary',
    requireReason: true,
  },
  assign: {
    title: 'Assign Case',
    body: 'Select an analyst to assign this case to. The assignment will be logged with a timestamp.',
    cta: 'Confirm Assignment',
    variant: 'primary',
  },
};

interface Props {
  modalId: string | null;
  onClose: () => void;
}

export function ConfirmModal({ modalId, onClose }: Props) {
  const [reason, setReason] = useState('');

  if (!modalId) return null;
  const cfg = MODALS[modalId];
  if (!cfg) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-[#161b22] border border-[#444c56] rounded-lg p-5 w-[440px] max-w-[90vw]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-sm font-bold text-[#e6edf3]">{cfg.title}</h3>
          <button onClick={onClose} className="text-[#656d76] hover:text-[#e6edf3] cursor-pointer">
            <X size={16} />
          </button>
        </div>
        <p className="text-xs text-[#8b949e] mb-4 leading-relaxed">{cfg.body}</p>
        {cfg.requireReason && (
          <div className="mb-4">
            <div className="text-[11px] font-semibold text-[#656d76] uppercase tracking-wider mb-1.5">
              Reason / Rationale (required)
            </div>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Enter your rationale for this decision..."
              className="w-full bg-[#21262d] border border-[#30363d] rounded-md p-2.5 text-xs text-[#e6edf3] resize-none min-h-[72px] outline-none focus:border-[#388bfd] font-sans"
            />
          </div>
        )}
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant={cfg.variant} onClick={onClose}>{cfg.cta}</Button>
        </div>
      </div>
    </div>
  );
}
