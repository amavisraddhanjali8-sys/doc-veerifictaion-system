import QRCode from 'qrcode';
import { ConstructionDocument, DocumentVersion, QRDataPayload, ScanResult } from '../types';

/**
 * Generates a data URL representation of a QR code for a specific document & version
 */
export async function generateDocumentQRCode(payload: QRDataPayload): Promise<string> {
  const jsonString = JSON.stringify(payload);
  try {
    const dataUrl = await QRCode.toDataURL(jsonString, {
      errorCorrectionLevel: 'H',
      margin: 2,
      width: 320,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    });
    return dataUrl;
  } catch (err) {
    console.error('Error generating QR code:', err);
    return '';
  }
}

/**
 * Generates a lightweight SVG string representation of a QR code
 */
export async function generateDocumentQRSVG(payload: QRDataPayload): Promise<string> {
  const jsonString = JSON.stringify(payload);
  try {
    const svg = await QRCode.toString(jsonString, {
      type: 'svg',
      errorCorrectionLevel: 'H',
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    });
    return svg;
  } catch (err) {
    console.error('Error generating QR SVG:', err);
    return '';
  }
}

/**
 * Simulates hashing document content
 */
export function generateSHA256Hash(docId: string, version: string, timestamp: string): string {
  const seed = `${docId}_v${version}_${timestamp}_builddoc_secret`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).padStart(8, '0');
  return `a3f5${hex}e1b299c${docId.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
}

/**
 * Parses scanned QR text into a QRDataPayload if valid JSON
 */
export function parseQRText(rawText: string): QRDataPayload | null {
  try {
    const parsed = JSON.parse(rawText);
    if (parsed && typeof parsed === 'object' && parsed.docId && parsed.version) {
      return parsed as QRDataPayload;
    }
    return null;
  } catch (e) {
    // If text format like "DRG-1001-A|v2.3"
    const parts = rawText.split('|');
    if (parts.length >= 2) {
      return {
        docId: parts[0].trim(),
        version: parts[1].trim(),
        timestamp: new Date().toISOString(),
        hash: 'legacy-hash',
        status: 'approved',
        project: 'Amithi Tower Project',
        discipline: 'Structural',
      };
    }
    return null;
  }
}

/**
 * Verifies scanned QR payload against current central database
 */
export function verifyScanPayload(
  payload: QRDataPayload | null,
  rawText: string,
  documents: ConstructionDocument[],
  scannedBy: string = 'Field Inspector',
  userRole: string = 'Site Inspector',
  location: string = 'Grid Line B-12, Level 14'
): ScanResult {
  const timestamp = new Date().toISOString();
  const scanId = `SCAN-${Math.floor(100000 + Math.random() * 900000)}`;

  if (!payload) {
    // Check if rawText matches any docId directly
    const directMatch = documents.find(d => d.id.toLowerCase() === rawText.trim().toLowerCase());
    if (directMatch) {
      const latestVer = directMatch.versions.find(v => v.version === directMatch.currentVersion);
      return {
        scanId,
        scannedAt: timestamp,
        scannedBy,
        userRole,
        location,
        device: 'Rugged Tablet Scanner',
        rawText,
        matchedDocument: directMatch,
        matchedVersion: latestVer,
        statusResult: directMatch.status === 'approved' ? 'CURRENT' : directMatch.status === 'under_review' ? 'UNDER_REVIEW' : 'SUPERSEDED',
        latestVersionAvailable: directMatch.currentVersion,
      };
    }

    return {
      scanId,
      scannedAt: timestamp,
      scannedBy,
      userRole,
      location,
      device: 'Rugged Tablet Scanner',
      rawText,
      statusResult: 'NOT_FOUND',
    };
  }

  // Find document in central repository by docId
  const matchDoc = documents.find(d => d.id.toLowerCase() === payload.docId.toLowerCase());

  if (!matchDoc) {
    return {
      scanId,
      scannedAt: timestamp,
      scannedBy,
      userRole,
      location,
      device: 'Rugged Tablet Scanner',
      scannedPayload: payload,
      rawText,
      statusResult: 'NOT_FOUND',
    };
  }

  // Find exact scanned version in document history
  const scannedVersion = matchDoc.versions.find(v => v.version === payload.version);

  // Compare scanned version against current active version in central repo
  if (payload.version === matchDoc.currentVersion && matchDoc.status === 'approved') {
    return {
      scanId,
      scannedAt: timestamp,
      scannedBy,
      userRole,
      location,
      device: 'Rugged Tablet Scanner',
      scannedPayload: payload,
      rawText,
      matchedDocument: matchDoc,
      matchedVersion: scannedVersion || matchDoc.versions[0],
      statusResult: 'CURRENT',
      latestVersionAvailable: matchDoc.currentVersion,
    };
  }

  if (matchDoc.status === 'under_review') {
    return {
      scanId,
      scannedAt: timestamp,
      scannedBy,
      userRole,
      location,
      device: 'Rugged Tablet Scanner',
      scannedPayload: payload,
      rawText,
      matchedDocument: matchDoc,
      matchedVersion: scannedVersion,
      statusResult: 'UNDER_REVIEW',
      latestVersionAvailable: matchDoc.currentVersion,
    };
  }

  // Otherwise, if payload version is older than current version or status is superseded
  return {
    scanId,
    scannedAt: timestamp,
    scannedBy,
    userRole,
    location,
    device: 'Rugged Tablet Scanner',
    scannedPayload: payload,
    rawText,
    matchedDocument: matchDoc,
    matchedVersion: scannedVersion,
    statusResult: 'SUPERSEDED',
    latestVersionAvailable: matchDoc.currentVersion,
  };
}
