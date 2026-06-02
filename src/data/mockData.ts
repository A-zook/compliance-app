import type { ComplianceAlert, ReviewCase, MerchantEntity, AnalystUser, DocumentRecord, RiskMatch, Note, AuditEvent } from '../types';

export const ANALYSTS: AnalystUser[] = [
  { id: 'ac', initials: 'AC', name: 'Alice Chen', email: 'a.chen@passpoint.io', role: 'senior_reviewer', openCases: 8, criticalCases: 2, escalatedCases: 1, avgReviewHours: 2.1, capacityPct: 72 },
  { id: 'sm', initials: 'SM', name: 'Sam Morris', email: 's.morris@passpoint.io', role: 'team_lead', openCases: 11, criticalCases: 3, escalatedCases: 4, avgReviewHours: 2.8, capacityPct: 92 },
  { id: 'jo', initials: 'JO', name: 'James Okafor', email: 'j.okafor@passpoint.io', role: 'analyst', openCases: 6, criticalCases: 1, escalatedCases: 1, avgReviewHours: 2.2, capacityPct: 55 },
  { id: 'lk', initials: 'LK', name: 'Leila Khoury', email: 'l.khoury@passpoint.io', role: 'analyst', openCases: 6, criticalCases: 0, escalatedCases: 1, avgReviewHours: 1.9, capacityPct: 48 },
];

export const ALERTS: ComplianceAlert[] = [
  { id: 'ALT-2041', entity: 'Nexus Payments Ltd', entityType: 'Merchant', country: 'GB', source: 'Sanctions', severity: 'critical', riskScore: 92, createdAt: 'Today 07:02', status: 'escalated', analyst: 'S. Morris', caseId: 'CASE-2041' },
  { id: 'ALT-2038', entity: 'Vortex Trading Co', entityType: 'Business', country: 'AE', source: 'PEP Match', severity: 'high', riskScore: 77, createdAt: 'Today 06:15', status: 'review', analyst: 'A. Chen', caseId: 'CASE-2038' },
  { id: 'ALT-2035', entity: 'Brightpath Solutions', entityType: 'Merchant', country: 'NG', source: 'Doc Mismatch', severity: 'medium', riskScore: 54, createdAt: 'Yesterday 14:30', status: 'waiting', analyst: 'J. Okafor', caseId: 'CASE-2035' },
  { id: 'ALT-2031', entity: 'Cerulean FX Ltd', entityType: 'Business', country: 'SG', source: 'AML Rule', severity: 'high', riskScore: 68, createdAt: 'Yesterday 11:22', status: 'review', analyst: 'L. Khoury', caseId: 'CASE-2031' },
  { id: 'ALT-2027', entity: 'Apex Digital Services', entityType: 'Merchant', country: 'GB', source: 'Sanctions', severity: 'critical', riskScore: 88, createdAt: '2 days ago', status: 'escalated', analyst: 'S. Morris', caseId: 'CASE-2027' },
  { id: 'ALT-2025', entity: 'Meridian Retail Group', entityType: 'Merchant', country: 'US', source: 'Velocity', severity: 'medium', riskScore: 45, createdAt: '2 days ago', status: 'new', analyst: null, caseId: 'CASE-2029' },
  { id: 'ALT-2022', entity: 'Ironforge Capital', entityType: 'Business', country: 'CH', source: 'PEP Match', severity: 'high', riskScore: 71, createdAt: '3 days ago', status: 'review', analyst: 'A. Chen', caseId: 'CASE-2022' },
  { id: 'ALT-2019', entity: 'Goldleaf Remittance', entityType: 'Merchant', country: 'SN', source: 'AML Rule', severity: 'medium', riskScore: 49, createdAt: '3 days ago', status: 'waiting', analyst: 'J. Okafor', caseId: 'CASE-2019' },
  { id: 'ALT-2017', entity: 'Praxis Consulting Ltd', entityType: 'Business', country: 'CY', source: 'Geo Risk', severity: 'medium', riskScore: 52, createdAt: '4 days ago', status: 'new', analyst: null, caseId: 'CASE-2017' },
  { id: 'ALT-2014', entity: 'BlueStar Logistics', entityType: 'Merchant', country: 'AE', source: 'Doc Mismatch', severity: 'low', riskScore: 28, createdAt: '4 days ago', status: 'new', analyst: null, caseId: 'CASE-2014' },
  { id: 'ALT-2011', entity: 'Oasis Payments', entityType: 'Merchant', country: 'NG', source: 'Velocity', severity: 'high', riskScore: 74, createdAt: '5 days ago', status: 'review', analyst: 'L. Khoury', caseId: 'CASE-2011' },
  { id: 'ALT-2009', entity: 'Stellar Fintech GmbH', entityType: 'Business', country: 'DE', source: 'PEP Match', severity: 'medium', riskScore: 41, createdAt: '5 days ago', status: 'fp', analyst: 'A. Chen', caseId: 'CASE-2009' },
  { id: 'ALT-2005', entity: 'Cascade Digital Inc', entityType: 'Merchant', country: 'US', source: 'Sanctions', severity: 'low', riskScore: 22, createdAt: '6 days ago', status: 'new', analyst: null, caseId: 'CASE-2005' },
  { id: 'ALT-2002', entity: 'Dynamo Finance Ltd', entityType: 'Business', country: 'IM', source: 'Geo Risk', severity: 'critical', riskScore: 83, createdAt: '6 days ago', status: 'escalated', analyst: 'S. Morris', caseId: 'CASE-2002' },
];

export const CASES: ReviewCase[] = [
  { id: 'CASE-2041', merchantId: 'm1', merchantName: 'Nexus Payments Ltd', country: 'GB', caseType: 'Merchant Onboarding', status: 'escalated', severity: 'critical', analyst: 'S. Morris', dueDate: 'Overdue 6h', lastUpdated: 'Today 09:14', riskScore: 92, linkedAlerts: ['ALT-2041', 'ALT-2039', 'ALT-2036'], docsTotal: 4, docsPending: 2 },
  { id: 'CASE-2038', merchantId: 'm2', merchantName: 'Vortex Trading Co', country: 'AE', caseType: 'Periodic Review', status: 'review', severity: 'high', analyst: 'A. Chen', dueDate: 'Due in 3h', lastUpdated: 'Today 08:47', riskScore: 77, linkedAlerts: ['ALT-2038'], docsTotal: 3, docsPending: 0 },
  { id: 'CASE-2035', merchantId: 'm3', merchantName: 'Brightpath Solutions', country: 'NG', caseType: 'KYC Review', status: 'waiting', severity: 'medium', analyst: 'J. Okafor', dueDate: 'Due in 18h', lastUpdated: 'Yesterday 16:22', riskScore: 54, linkedAlerts: ['ALT-2035'], docsTotal: 3, docsPending: 1 },
  { id: 'CASE-2031', merchantId: 'm4', merchantName: 'Cerulean FX Ltd', country: 'SG', caseType: 'AML Trigger', status: 'review', severity: 'high', analyst: 'L. Khoury', dueDate: 'Due in 6h', lastUpdated: 'Yesterday 14:05', riskScore: 68, linkedAlerts: ['ALT-2031'], docsTotal: 4, docsPending: 0 },
  { id: 'CASE-2029', merchantId: 'm5', merchantName: 'Meridian Retail Group', country: 'US', caseType: 'Enhanced Due Diligence', status: 'new', severity: 'medium', analyst: null, dueDate: 'Due in 20h', lastUpdated: 'Today 07:30', riskScore: 45, linkedAlerts: ['ALT-2025'], docsTotal: 5, docsPending: 5 },
  { id: 'CASE-2027', merchantId: 'm6', merchantName: 'Apex Digital Services', country: 'GB', caseType: 'Sanctions Screen', status: 'escalated', severity: 'critical', analyst: 'S. Morris', dueDate: 'Overdue 2h', lastUpdated: '2 days ago', riskScore: 88, linkedAlerts: ['ALT-2027'], docsTotal: 3, docsPending: 1 },
  { id: 'CASE-2022', merchantId: 'm7', merchantName: 'Ironforge Capital', country: 'CH', caseType: 'PEP Review', status: 'review', severity: 'high', analyst: 'A. Chen', dueDate: 'Due in 12h', lastUpdated: '3 days ago', riskScore: 71, linkedAlerts: ['ALT-2022'], docsTotal: 4, docsPending: 0 },
];

export const MERCHANTS: MerchantEntity[] = [
  { id: 'm1', mid: '4491-GB', name: 'Nexus Payments Ltd', country: 'United Kingdom', countryCode: '🇬🇧', businessType: 'Payment Processor', onboardedDate: '2024-11-02', riskLevel: 'critical', reviewStatus: 'escalated', openCases: 3, docsComplete: false, docsMissing: 2, director: 'Viktor Rasmussen', regNumber: 'GB-11847302', incorporationDate: '2019-03-14', operatingMarkets: ['UK', 'AE', 'NG'] },
  { id: 'm2', mid: '3385-AE', name: 'Vortex Trading Co', country: 'United Arab Emirates', countryCode: '🇦🇪', businessType: 'Trading Platform', onboardedDate: '2024-09-15', riskLevel: 'high', reviewStatus: 'review', openCases: 1, docsComplete: true, director: 'Hamdan Al-Rashid', regNumber: 'AE-TRD-88291', incorporationDate: '2021-07-20', operatingMarkets: ['AE', 'SA', 'QA'] },
  { id: 'm3', mid: '5571-NG', name: 'Brightpath Solutions', country: 'Nigeria', countryCode: '🇳🇬', businessType: 'Fintech · Remittance', onboardedDate: '2024-10-08', riskLevel: 'medium', reviewStatus: 'waiting', openCases: 1, docsComplete: false, docsMissing: 1, director: 'Chidinma Eze', regNumber: 'RC-1049201', incorporationDate: '2020-04-11', operatingMarkets: ['NG', 'GH', 'KE'] },
  { id: 'm4', mid: '2290-SG', name: 'Cerulean FX Ltd', country: 'Singapore', countryCode: '🇸🇬', businessType: 'Forex Broker', onboardedDate: '2024-08-20', riskLevel: 'high', reviewStatus: 'review', openCases: 1, docsComplete: true, director: 'Wei Liang Chen', regNumber: 'SG-202209871K', incorporationDate: '2022-02-28', operatingMarkets: ['SG', 'MY', 'ID'] },
  { id: 'm5', mid: '8812-US', name: 'Meridian Retail Group', country: 'United States', countryCode: '🇺🇸', businessType: 'E-Commerce', onboardedDate: '2024-11-28', riskLevel: 'medium', reviewStatus: 'new', openCases: 1, docsComplete: false, docsMissing: 5, director: 'Sandra Kowalski', regNumber: 'US-EIN-881204', incorporationDate: '2018-11-05', operatingMarkets: ['US', 'CA'] },
  { id: 'm6', mid: '1102-GB', name: 'Apex Digital Services', country: 'United Kingdom', countryCode: '🇬🇧', businessType: 'SaaS · Payments', onboardedDate: '2024-06-01', riskLevel: 'critical', reviewStatus: 'escalated', openCases: 2, docsComplete: false, docsMismatch: true, director: 'Oliver Sutton', regNumber: 'GB-09341027', incorporationDate: '2017-09-14', operatingMarkets: ['UK', 'EU'] },
  { id: 'm7', mid: '6643-KE', name: 'Solarflare Media Ltd', country: 'Kenya', countryCode: '🇰🇪', businessType: 'Digital Media', onboardedDate: '2024-07-14', riskLevel: 'low', reviewStatus: 'approved', openCases: 0, docsComplete: true, director: 'Amara Osei', regNumber: 'KE-2020/44891', incorporationDate: '2020-01-09', operatingMarkets: ['KE', 'TZ', 'UG'] },
];

export const DOCUMENTS: DocumentRecord[] = [
  { id: 'doc1', filename: 'benef_ownership_nexus.pdf', merchantName: 'Nexus Payments Ltd', docType: 'Ownership Declaration', uploadedAt: 'Today 06:18', sizeMb: 2.4, fileType: 'PDF', extractionQuality: 61, status: 'mismatch', mismatches: [{ field: 'Registered Name', submitted: 'Nexus Payment Services Ltd', expected: 'Nexus Payments Ltd' }] },
  { id: 'doc2', filename: 'director_passport_vortex.jpg', merchantName: 'Vortex Trading Co', docType: 'Passport / ID', uploadedAt: 'Yesterday 14:22', sizeMb: 1.1, fileType: 'JPEG', extractionQuality: 74, status: 'pending' },
  { id: 'doc3', filename: 'bank_statement_brightpath.pdf', merchantName: 'Brightpath Solutions', docType: 'Bank Statement', uploadedAt: '2024-11-30', sizeMb: 5.7, fileType: 'PDF', extractionQuality: 91, status: 'pending' },
  { id: 'doc4', filename: 'cert_incorporation_cerulean.pdf', merchantName: 'Cerulean FX Ltd', docType: 'Incorporation Cert', uploadedAt: '2024-11-28', sizeMb: 0.8, fileType: 'PDF', extractionQuality: 96, status: 'verified' },
  { id: 'doc5', filename: 'utility_bill_apex.pdf', merchantName: 'Apex Digital Services', docType: 'Utility Bill', uploadedAt: '2024-11-27', sizeMb: 1.2, fileType: 'PDF', extractionQuality: 58, status: 'mismatch', mismatches: [{ field: 'Address Line 1', submitted: '14 Baker Street, London', expected: '14 Baker St, London, W1U 7AX' }] },
];

export const RISK_MATCHES: RiskMatch[] = [
  { id: 'rm1', entity: 'Nexus Payments Ltd', list: 'OFAC SDN List', confidence: 87, severity: 'critical', summary: 'Match against OFAC SDN entry #12847 — "Nexus Payment Holdings Ltd". Name similarity and registered country overlap. Prior review flagged in 2022. Senior reviewer confirmation required before proceeding.', rules: ['SDN-NAME-FUZZY', 'GEO-OVERLAP', 'PRIOR-FLAG'], type: 'sanctions', status: 'active' },
  { id: 'rm2', entity: 'Viktor Rasmussen (Director)', list: 'PEP Database', confidence: 72, severity: 'high', summary: 'Director Viktor Rasmussen matches PEP database entry — former Ministry of Finance official (DE, 2016–2020). Enhanced due diligence required. Relationship type: Direct Beneficial Owner.', rules: ['PEP-NAME-MATCH', 'ROLE-POLITICAL'], type: 'pep', status: 'active' },
  { id: 'rm3', entity: 'Cerulean FX Ltd', list: 'EU Consolidated Sanctions', confidence: 34, severity: 'low', summary: 'Low-confidence name match against EU consolidated sanctions list. Address, company number, and director details do not align with listed entity. No prior adverse history found for this merchant.', rules: ['EU-NAME-FUZZY'], type: 'sanctions', status: 'fp' },
];

export const CASE_NOTES: Note[] = [
  { id: 'n1', authorInitials: 'SM', authorName: 'Sam Morris', authorRole: 'Team Lead', timestamp: 'Today 09:14', content: 'Escalated to senior review queue. OFAC match confidence is 87% — this exceeds our 80% threshold for mandatory escalation. Awaiting confirmation from Compliance Director before any decision. Beneficial ownership declaration has been flagged for name mismatch between submitted form and Companies House data.' },
  { id: 'n2', authorInitials: 'AC', authorName: 'Alice Chen', authorRole: 'Senior Reviewer', timestamp: 'Yesterday 16:47', content: 'Initial screening completed. Two of four required documents uploaded. Director passport review pending. Note: this case has prior adverse history from 2023 review — see CASE-1782 for reference.' },
];

export const AUDIT_TIMELINE: AuditEvent[] = [
  { id: 'a1', title: 'Escalated to Senior Review Queue', meta: 'Sam Morris · Today 09:14 · Reason: OFAC match >80% threshold', color: 'var(--purple)', timestamp: 'Today 09:14' },
  { id: 'a2', title: 'Sanctions Alert Triggered — ALT-2041', meta: 'System · Today 07:02 · OFAC SDN match 87%', color: 'var(--red)', timestamp: 'Today 07:02' },
  { id: 'a3', title: 'Document Mismatch Detected', meta: 'System · Yesterday 16:40 · Beneficial ownership declaration', color: 'var(--amber)', timestamp: 'Yesterday 16:40' },
  { id: 'a4', title: 'Note Added by Alice Chen', meta: 'Yesterday 16:47 · Initial screening complete', color: 'var(--blue)', timestamp: 'Yesterday 16:47' },
  { id: 'a5', title: 'Assigned to Alice Chen', meta: 'Yesterday 12:00 · Auto-assigned by queue system', color: 'var(--text3)', timestamp: 'Yesterday 12:00' },
  { id: 'a6', title: 'Case Created from Alert ALT-2041', meta: '2024-12-01 11:30 · System', color: 'var(--text3)', timestamp: '2024-12-01 11:30' },
  { id: 'a7', title: 'Merchant Application Submitted', meta: '2024-11-02 · Onboarding portal', color: 'var(--text3)', timestamp: '2024-11-02' },
];
