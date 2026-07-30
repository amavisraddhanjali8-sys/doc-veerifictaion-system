export type DocumentStatus = 'approved' | 'superseded' | 'under_review' | 'not_found' | 'draft' | 'archived';

export type Discipline = 'Architectural' | 'Structural' | 'MEP' | 'Civil' | 'Fire Protection' | 'Safety' | 'General';

export type DocumentCategory = 'Drawings' | 'Specifications' | 'RFIs' | 'Submittals' | 'Change Orders' | 'Inspection Records';

export type UserRole = 'Doc Control Lead' | 'Field Inspector' | 'Site Superintendent' | 'Project Manager' | 'Subcontractor';

export interface Project {
  id: string; // e.g. "PRJ-2026-001"
  projectNumber: string; // e.g. "PRJ-2026-001"
  name: string; // e.g. "Amithi Tower High-Rise"
  client: string; // e.g. "Amithi Power Consultants Ltd"
  contractor: string; // e.g. "Apex Construction Corp"
  location: string; // e.g. "Seattle, WA - Sector 4"
  category: string; // e.g. "Commercial High-Rise", "Infrastructure", "Residential"
  floorsOrUnits?: string; // e.g. "42 Floors"
  budget?: string; // e.g. "$125,000,000"
  isoCode: string; // e.g. "ISO-19650-2-AMITHI"
  startDate: string; // e.g. "2026-01-15"
  status: 'Active' | 'Planning' | 'Completed' | 'On Hold';
  description?: string;
  totalDocs?: number;
}

export interface DocumentVersion {
  version: string; // e.g. "1.0", "2.3"
  uploadedAt: string;
  uploadedBy: string;
  role: string;
  notes: string;
  fileUrl?: string;
  previewImage?: string;
  hash: string;
  status: DocumentStatus;
  changesSummary?: string[];
  approvedBy?: string;
  approvedAt?: string;
  qrPayload: {
    docId: string;
    version: string;
    timestamp: string;
    hash: string;
    status: DocumentStatus;
    project: string;
    discipline: Discipline;
  };
}

export interface ConstructionDocument {
  id: string; // e.g. "DRG-1001-A"
  title: string;
  category: DocumentCategory;
  discipline: Discipline;
  project: string;
  currentVersion: string; // e.g. "2.3"
  sheetNumber?: string;
  location?: string;
  status: DocumentStatus;
  updatedAt: string;
  versions: DocumentVersion[];
  tags: string[];
  assignedTo?: string;
  reviewStage?: 'Internal Draft' | 'Consultant Review' | 'GC Approval' | 'Issued for Construction';
}

export interface QRDataPayload {
  docId: string;
  version: string;
  timestamp: string;
  hash: string;
  status: DocumentStatus;
  project: string;
  discipline: Discipline;
}

export interface ScanResult {
  scanId: string;
  scannedAt: string;
  scannedBy: string;
  userRole: string;
  location: string;
  device: string;
  scannedPayload?: QRDataPayload;
  rawText?: string;
  matchedDocument?: ConstructionDocument;
  matchedVersion?: DocumentVersion;
  statusResult: 'CURRENT' | 'SUPERSEDED' | 'UNDER_REVIEW' | 'NOT_FOUND' | 'INVALID_HASH';
  latestVersionAvailable?: string;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  docId: string;
  docTitle: string;
  action: 'UPLOAD_NEW' | 'VERSION_UPGRADE' | 'QR_SCAN_VERIFIED' | 'QR_SCAN_SUPERSEDED_ALERT' | 'APPROVAL_GRANTED' | 'REVISION_REQUESTED' | 'STICKER_PRINTED';
  user: string;
  role: string;
  details: string;
  ipAddress: string;
  device: string;
}

export interface SoftwareSolution {
  id: string;
  name: string;
  tier: 'Tier 1: Enterprise' | 'Tier 2: Mid-Size & Specialty' | 'Tier 3: Niche & Open-Source';
  bestFor: string;
  keyFeatures: string[];
  qrIntegration: string;
  estimatedCostRange: string;
  badgeColor: string;
  rating: number;
}
