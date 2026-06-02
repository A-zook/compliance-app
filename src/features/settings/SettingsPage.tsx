import { useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { Button, AnalystAvatar, KVRow } from '../../components/ui';
import { useAuthStore } from '../../stores/authStore';
import { useUIStore } from '../../stores/uiStore';
import { ConfirmModal } from '../../components/ConfirmModal';
import { Lock, Bell, Eye, Shield, Download } from 'lucide-react';

const SECTIONS = [
  { label: 'Account & Profile', icon: <Eye size={13} /> },
  { label: 'Notifications', icon: <Bell size={13} /> },
  { label: 'Case Preferences', icon: <Eye size={13} /> },
  { label: 'Security & Session', icon: <Lock size={13} /> },
  { label: 'Roles & Permissions', icon: <Shield size={13} /> },
  { label: 'Audit & Export', icon: <Download size={13} /> },
];

export function SettingsPage() {
  const [activeSection, setActiveSection] = useState(0);
  const { currentUser } = useAuthStore();
  const { activeModal, setModal } = useUIStore();
  const [name, setName] = useState('Alice Chen');

  return (
    <AppShell title="Settings & Permissions">
      <div className="flex flex-col h-full overflow-y-auto">
        <div className="p-4">
          <div className="grid grid-cols-[220px_1fr] gap-4 max-w-4xl">
            {/* Sidebar nav */}
            <div className="rounded-lg border border-[#30363d] overflow-hidden" style={{ background: 'var(--bg2)' }}>
              <div className="py-1">
                {SECTIONS.map((s, i) => (
                  <button
                    key={s.label}
                    onClick={() => setActiveSection(i)}
                    className={`w-full flex items-center gap-2 px-3.5 py-2 text-xs cursor-pointer transition-all border-l-2 text-left ${
                      activeSection === i
                        ? 'border-l-blue-400 bg-blue-950/20 text-blue-400'
                        : 'border-l-transparent text-[#8b949e] hover:bg-[#1c2128]'
                    }`}
                  >
                    {s.icon} {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-4">
              {/* Account & Profile */}
              {activeSection === 0 && (
                <>
                  <div className="rounded-lg border border-[#30363d] p-5" style={{ background: 'var(--bg2)' }}>
                    <div className="text-sm font-semibold text-[#e6edf3] border-b border-[#30363d] pb-3 mb-4">Account Profile</div>
                    <div className="flex items-center gap-4 mb-5">
                      <AnalystAvatar initials={currentUser?.initials || 'AC'} size="lg" />
                      <div>
                        <div className="text-sm font-bold text-[#e6edf3]">{currentUser?.name}</div>
                        <div className="text-xs text-[#656d76]">{currentUser?.email}</div>
                        <span className="mt-1 inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold bg-blue-950/40 text-blue-400 border border-blue-400/20">
                          {currentUser?.role}
                        </span>
                      </div>
                    </div>
                    <div className="grid gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#656d76] uppercase tracking-wider mb-1.5">Full Name</label>
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-md outline-none text-[#e6edf3]"
                          style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#656d76] uppercase tracking-wider mb-1.5">Work Email</label>
                        <input
                          value={currentUser?.email}
                          disabled
                          className="w-full px-3 py-2 text-xs rounded-md text-[#656d76] cursor-not-allowed"
                          style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="primary">Save Changes</Button>
                      <Button variant="ghost">Cancel</Button>
                    </div>
                  </div>
                </>
              )}

              {/* Notifications */}
              {activeSection === 1 && (
                <div className="rounded-lg border border-[#30363d] p-5" style={{ background: 'var(--bg2)' }}>
                  <div className="text-sm font-semibold text-[#e6edf3] border-b border-[#30363d] pb-3 mb-4">Notification Preferences</div>
                  {[
                    { label: 'Critical Alert Assigned to Me', sub: 'Immediate notification via email and in-app', on: true },
                    { label: 'Case Escalated', sub: 'When a case I own is escalated to senior review', on: true },
                    { label: 'Document Uploaded for My Case', sub: 'When merchant uploads a required document', on: true },
                    { label: 'SLA Warning (4h before breach)', sub: 'Reminder before a case SLA deadline', on: true },
                    { label: 'Team Broadcast Messages', sub: 'Messages sent to all analysts by Team Lead', on: false },
                    { label: 'Weekly Workload Summary', sub: 'Every Monday morning digest', on: false },
                  ].map((n) => (
                    <div key={n.label} className="flex items-center justify-between py-3 border-b border-[#30363d] last:border-0">
                      <div>
                        <div className="text-xs font-medium text-[#e6edf3]">{n.label}</div>
                        <div className="text-[11px] text-[#656d76] mt-0.5">{n.sub}</div>
                      </div>
                      <button
                        className={`w-9 h-5 rounded-full transition-colors cursor-pointer relative ${n.on ? 'bg-blue-500' : 'bg-[#30363d]'}`}
                      >
                        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${n.on ? 'translate-x-4' : 'translate-x-0.5'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Case Preferences */}
              {activeSection === 2 && (
                <div className="rounded-lg border border-[#30363d] p-5" style={{ background: 'var(--bg2)' }}>
                  <div className="text-sm font-semibold text-[#e6edf3] border-b border-[#30363d] pb-3 mb-4">Case View Preferences</div>
                  {[
                    { label: 'Default Queue View', opts: ['All Alerts', 'Assigned to Me', 'High Risk Only'], val: 'Assigned to Me' },
                    { label: 'Default Sort Order', opts: ['Risk Score (High–Low)', 'Date Created', 'SLA Deadline'], val: 'Risk Score (High–Low)' },
                    { label: 'Rows per Page', opts: ['25', '50', '100'], val: '50' },
                  ].map((p) => (
                    <div key={p.label} className="flex items-center justify-between py-3 border-b border-[#30363d] last:border-0">
                      <span className="text-xs text-[#8b949e]">{p.label}</span>
                      <select
                        defaultValue={p.val}
                        className="px-2 py-1 text-xs rounded-md cursor-pointer text-[#e6edf3] outline-none"
                        style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
                      >
                        {p.opts.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              )}

              {/* Security */}
              {activeSection === 3 && (
                <div className="rounded-lg border border-[#30363d] p-5" style={{ background: 'var(--bg2)' }}>
                  <div className="text-sm font-semibold text-[#e6edf3] border-b border-[#30363d] pb-3 mb-4">Security & Session</div>
                  <KVRow label="Last Login" value="Today 08:42 · London, UK" />
                  <KVRow label="Session Timeout" value="30 minutes inactivity" />
                  <KVRow label="2FA Status" value={<span className="text-green-400">Enabled — Authenticator App</span>} />
                  <KVRow label="API Access" value={<span className="text-red-400">Disabled for this role</span>} />
                  <KVRow label="Active Sessions" value="1 session" />
                  <KVRow label="Password Last Changed" value="47 days ago" valueClass="text-amber-400" />
                  <div className="flex gap-2 mt-4 flex-wrap">
                    <Button variant="ghost"><Lock size={11} /> Change Password</Button>
                    <Button variant="ghost">View Active Sessions</Button>
                    <Button variant="danger" onClick={() => setModal('export')}>
                      <Download size={11} /> Export My Audit Log
                    </Button>
                  </div>
                </div>
              )}

              {/* Roles & Permissions */}
              {activeSection === 4 && (
                <div className="rounded-lg border border-[#30363d] p-5" style={{ background: 'var(--bg2)' }}>
                  <div className="text-sm font-semibold text-[#e6edf3] border-b border-[#30363d] pb-3 mb-4">Role & Permissions</div>
                  <div className="mb-4 p-3 rounded-md border border-[#30363d]" style={{ background: 'var(--bg3)' }}>
                    <div className="text-[11px] text-[#656d76] mb-1">Assigned Role</div>
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-semibold bg-blue-950/40 text-blue-400 border border-blue-400/20">
                      <Shield size={11} className="mr-1" /> Senior Reviewer
                    </span>
                  </div>
                  {[
                    { action: 'View All Cases & Alerts', allowed: true },
                    { action: 'Add Internal Notes', allowed: true },
                    { action: 'Approve Cases (up to Medium severity)', allowed: true },
                    { action: 'Reject Cases', allowed: true },
                    { action: 'Escalate to Senior Review', allowed: true },
                    { action: 'Request More Information', allowed: true },
                    { action: 'Approve Critical / High Cases', allowed: false, note: 'Team Lead required' },
                    { action: 'Manage Team Assignments', allowed: false, note: 'Team Lead only' },
                    { action: 'Export Compliance Reports', allowed: 'confirm', note: 'Requires confirmation + audit log' },
                    { action: 'Access API / Integrations', allowed: false, note: 'Admin only' },
                  ].map((p) => (
                    <div key={p.action} className="flex items-center justify-between py-2 border-b border-[#30363d] last:border-0">
                      <span className="text-xs text-[#8b949e]">{p.action}</span>
                      <div className="flex items-center gap-2">
                        {p.note && <span className="text-[11px] text-[#656d76]">{p.note}</span>}
                        <span className={`text-[11px] font-semibold ${p.allowed === true ? 'text-green-400' : p.allowed === 'confirm' ? 'text-amber-400' : 'text-red-400'}`}>
                          {p.allowed === true ? '✓ Allowed' : p.allowed === 'confirm' ? '⚠ Restricted' : '✗ Denied'}
                        </span>
                      </div>
                    </div>
                  ))}
                  <p className="text-[11px] text-[#656d76] mt-4">Role changes require approval from Compliance Director. Contact your Team Lead to request elevated access.</p>
                </div>
              )}

              {/* Audit & Export */}
              {activeSection === 5 && (
                <div className="rounded-lg border border-[#30363d] p-5" style={{ background: 'var(--bg2)' }}>
                  <div className="text-sm font-semibold text-[#e6edf3] border-b border-[#30363d] pb-3 mb-4">Audit & Export</div>
                  <div className="mb-4 p-3 rounded-md bg-amber-950/20 border border-amber-400/20 text-xs text-amber-400">
                    All export actions are logged and traceable. Exports must comply with your organization's data handling policy.
                  </div>
                  {[
                    { label: 'Export My Case Decisions (CSV)', desc: 'All decisions made by you in the last 90 days' },
                    { label: 'Export Alert Audit Log (PDF)', desc: 'Full alert activity log with timestamps' },
                    { label: 'Export Team Workload Report', desc: 'Summary of team assignments and turnaround' },
                  ].map((e) => (
                    <div key={e.label} className="flex items-center justify-between py-3 border-b border-[#30363d] last:border-0">
                      <div>
                        <div className="text-xs font-medium text-[#e6edf3]">{e.label}</div>
                        <div className="text-[11px] text-[#656d76] mt-0.5">{e.desc}</div>
                      </div>
                      <Button variant="ghost" onClick={() => setModal('export')}>
                        <Download size={11} /> Export
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <ConfirmModal modalId={activeModal} onClose={() => setModal(null)} />
    </AppShell>
  );
}
