export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type CaseStatus = 'new' | 'review' | 'escalated' | 'waiting' | 'approved' | 'rejected' | 'fp';
export type DocStatus = 'pending' | 'verified' | 'mismatch' | 'rejected' | 'missing';
export type AnalystRole = 'analyst' | 'senior_reviewer' | 'team_lead' | 'admin';

export interface AnalystUser {
  id: string;
  initials: string;
  name: string;
  email: string;
  role: AnalystRole;
  openCases: number;
  criticalCases: number;
  escalatedCases: number;
  avgReviewHours: number;
  capacityPct: number;
}

export interface MerchantEntity {
  id: string;
  mid: string;
  name: string;
  country: string;
  countryCode: string;
  businessType: string;
  onboardedDate: string;
  riskLevel: Severity;
  reviewStatus: CaseStatus;
  openCases: number;
  docsComplete: boolean;
  docsMissing?: number;
  docsMismatch?: boolean;
  director: string;
  regNumber: string;
  incorporationDate: string;
  operatingMarkets: string[];
}

export interface ComplianceAlert {
  id: string;
  entity: string;
  entityType: string;
  country: string;
  source: string;
  severity: Severity;
  riskScore: number;
  createdAt: string;
  status: CaseStatus;
  analyst: string | null;
  caseId: string;
}

export interface ReviewCase {
  id: string;
  merchantId: string;
  merchantName: string;
  country: string;
  caseType: string;
  status: CaseStatus;
  severity: Severity;
  analyst: string | null;
  dueDate: string;
  lastUpdated: string;
  riskScore: number;
  linkedAlerts: string[];
  docsTotal: number;
  docsPending: number;
}

export interface DocumentRecord {
  id: string;
  filename: string;
  merchantName: string;
  docType: string;
  uploadedAt: string;
  sizeMb: number;
  fileType: string;
  extractionQuality: number;
  status: DocStatus;
  mismatches?: { field: string; submitted: string; expected: string }[];
}

export interface AuditEvent {
  id: string;
  title: string;
  meta: string;
  color: string;
  timestamp: string;
}

export interface RiskMatch {
  id: string;
  entity: string;
  list: string;
  confidence: number;
  severity: Severity;
  summary: string;
  rules: string[];
  type: 'sanctions' | 'pep' | 'adverse_media';
  status: 'active' | 'fp' | 'escalated';
}

export interface Note {
  id: string;
  authorInitials: string;
  authorName: string;
  authorRole: string;
  timestamp: string;
  content: string;
}
