import { ConstructionDocument, AuditLogItem, Project } from '../types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'PRJ-2026-001',
    projectNumber: 'PRJ-2026-001',
    name: 'Amithi Tower High-Rise',
    client: 'Amithi Power Consultants Ltd',
    contractor: 'Apex Construction Corp',
    location: 'Seattle, WA - Sector 4 (Grid 12-B)',
    category: 'Commercial High-Rise',
    floorsOrUnits: '42 Floors',
    budget: '$125,000,000',
    isoCode: 'ISO-19650-2-AMITHI',
    startDate: '2026-01-15',
    status: 'Active',
    description: '42-story luxury commercial high-rise tower featuring unitized curtain wall, PT slab construction, and underground plant infrastructure.',
    totalDocs: 6,
  },
  {
    id: 'PRJ-2026-002',
    projectNumber: 'PRJ-2026-002',
    name: 'Metro Bay Bridge & Transit Hub',
    client: 'Department of Transportation',
    contractor: 'Vance Infrastructure Partners',
    location: 'San Francisco, CA - Pier 91 Hub',
    category: 'Infrastructure & Civil',
    floorsOrUnits: '3 Terminals / 1.2 km Viaduct',
    budget: '$340,000,000',
    isoCode: 'ISO-19650-3-METROHUB',
    startDate: '2025-08-10',
    status: 'Active',
    description: 'Multi-modal transit terminal and cable-stayed elevated bridge structure connecting light rail line with harbor ferry terminals.',
    totalDocs: 4,
  },
  {
    id: 'PRJ-2026-003',
    projectNumber: 'PRJ-2026-003',
    name: 'Grand Central Logistics Center',
    client: 'Pinnacle Industrial REIT',
    contractor: 'Midwest Structural Builders',
    location: 'Dallas, TX - Logistics Zone 8',
    category: 'Industrial Facility',
    floorsOrUnits: '450,000 sq ft Warehouse',
    budget: '$68,500,000',
    isoCode: 'ISO-19650-1-LOGICENTER',
    startDate: '2026-03-01',
    status: 'Active',
    description: 'Automated fulfillment facility with long-span steel trusses, super-flat concrete slabs, and solar-ready roof canopy.',
    totalDocs: 3,
  },
];

export const INITIAL_DOCUMENTS: ConstructionDocument[] = [
  {
    id: 'DRG-1001-A',
    title: 'Level 14 Floor Framing & Slab Reinforcement Plan',
    category: 'Drawings',
    discipline: 'Structural',
    project: 'Amithi Tower Project',
    currentVersion: '2.3',
    sheetNumber: 'S-104',
    location: 'Tower Core - Sector B (Grid B-1 to B-12)',
    status: 'approved',
    updatedAt: '2026-07-28T14:30:00Z',
    tags: ['Slab', 'Rebar', 'High-Rise', 'Level 14', 'Post-Tension'],
    assignedTo: 'Marcus Vance (Lead Structural Engineer)',
    reviewStage: 'Issued for Construction',
    versions: [
      {
        version: '2.3',
        uploadedAt: '2026-07-28T14:30:00Z',
        uploadedBy: 'Marcus Vance',
        role: 'Lead Structural Engineer',
        notes: 'Revised post-tension tendon layout around mechanical duct opening per RFI-082 response. Added T25 rebar callouts at Column C-4.',
        status: 'approved',
        hash: 'a3f589c0e1b299cdr1001a23',
        approvedBy: 'David Chen (Project Director)',
        approvedAt: '2026-07-28T16:00:00Z',
        changesSummary: [
          'Shifted PT Tendon Profile by 150mm north near Duct Opening M-14',
          'Increased top rebar density to #8 @ 150mm O.C. at Column C4 shear head',
          'Updated concrete compressive strength requirement to 50 MPa @ 28 days'
        ],
        qrPayload: {
          docId: 'DRG-1001-A',
          version: '2.3',
          timestamp: '2026-07-28T14:30:00Z',
          hash: 'a3f589c0e1b299cdr1001a23',
          status: 'approved',
          project: 'Amithi Tower Project',
          discipline: 'Structural'
        }
      },
      {
        version: '2.2',
        uploadedAt: '2026-07-15T09:15:00Z',
        uploadedBy: 'Elena Rostova',
        role: 'BIM Coordinator',
        notes: 'Updated shear wall thickness from 400mm to 450mm following wind tunnel load updates.',
        status: 'superseded',
        hash: 'a3f511b0e1b299cdr1001a22',
        approvedBy: 'Marcus Vance',
        approvedAt: '2026-07-15T11:00:00Z',
        changesSummary: [
          'Thickened Core Wall W1 from 400mm to 450mm',
          'Adjusted rebar laps'
        ],
        qrPayload: {
          docId: 'DRG-1001-A',
          version: '2.2',
          timestamp: '2026-07-15T09:15:00Z',
          hash: 'a3f511b0e1b299cdr1001a22',
          status: 'superseded',
          project: 'Amithi Tower Project',
          discipline: 'Structural'
        }
      },
      {
        version: '1.0',
        uploadedAt: '2026-06-01T10:00:00Z',
        uploadedBy: 'Marcus Vance',
        role: 'Lead Structural Engineer',
        notes: 'Initial Issued for Review drawing draft.',
        status: 'superseded',
        hash: 'a3f500a0e1b299cdr1001a10',
        approvedBy: 'David Chen',
        approvedAt: '2026-06-02T10:00:00Z',
        changesSummary: ['Original baseline design layout'],
        qrPayload: {
          docId: 'DRG-1001-A',
          version: '1.0',
          timestamp: '2026-06-01T10:00:00Z',
          hash: 'a3f500a0e1b299cdr1001a10',
          status: 'superseded',
          project: 'Amithi Tower Project',
          discipline: 'Structural'
        }
      }
    ]
  },
  {
    id: 'DRG-2004-M',
    title: 'HVAC Chiller Piping & Plant Room Layout - Basement 2',
    category: 'Drawings',
    discipline: 'MEP',
    project: 'Amithi Tower Project',
    currentVersion: '1.4',
    sheetNumber: 'M-204',
    location: 'Basement Level B2 - Plant Room 02',
    status: 'approved',
    updatedAt: '2026-07-26T11:20:00Z',
    tags: ['Chiller', 'HVAC', 'Basement', 'Piping', 'Pumps'],
    assignedTo: 'Sarah Jenkins (MEP Lead)',
    reviewStage: 'Issued for Construction',
    versions: [
      {
        version: '1.4',
        uploadedAt: '2026-07-26T11:20:00Z',
        uploadedBy: 'Sarah Jenkins',
        role: 'MEP Lead',
        notes: 'Relocated Chiller #3 expansion tank clearance zone to align with acoustic damping pad foundation details.',
        status: 'approved',
        hash: 'a3f577a0e1b299cdr2004m14',
        approvedBy: 'David Chen',
        approvedAt: '2026-07-26T14:10:00Z',
        changesSummary: [
          'Rotated Chiller #3 by 15 degrees for maintenance aisle clearance',
          'Updated chilled water supply header pipe diameter to 350mm'
        ],
        qrPayload: {
          docId: 'DRG-2004-M',
          version: '1.4',
          timestamp: '2026-07-26T11:20:00Z',
          hash: 'a3f577a0e1b299cdr2004m14',
          status: 'approved',
          project: 'Amithi Tower Project',
          discipline: 'MEP'
        }
      },
      {
        version: '1.0',
        uploadedAt: '2026-06-10T08:30:00Z',
        uploadedBy: 'Sarah Jenkins',
        role: 'MEP Lead',
        notes: 'Initial Chiller Plant design tender drawing.',
        status: 'superseded',
        hash: 'a3f533a0e1b299cdr2004m10',
        approvedBy: 'David Chen',
        approvedAt: '2026-06-11T09:00:00Z',
        changesSummary: ['Baseline chiller installation layout'],
        qrPayload: {
          docId: 'DRG-2004-M',
          version: '1.0',
          timestamp: '2026-06-10T08:30:00Z',
          hash: 'a3f533a0e1b299cdr2004m10',
          status: 'superseded',
          project: 'Amithi Tower Project',
          discipline: 'MEP'
        }
      }
    ]
  },
  {
    id: 'SPEC-802-A',
    title: 'Unitized Glass Curtain Wall & Thermal Performance Spec',
    category: 'Specifications',
    discipline: 'Architectural',
    project: 'Amithi Tower Project',
    currentVersion: '3.1',
    sheetNumber: 'SPEC-08-4400',
    location: 'Exterior Envelope - Floors 01 to 42',
    status: 'under_review',
    updatedAt: '2026-07-29T08:15:00Z',
    tags: ['Facade', 'Curtainwall', 'Thermal', 'Acoustic', 'Glass'],
    assignedTo: 'Arthur Pendelton (Facade Consultant)',
    reviewStage: 'Consultant Review',
    versions: [
      {
        version: '3.1',
        uploadedAt: '2026-07-29T08:15:00Z',
        uploadedBy: 'Arthur Pendelton',
        role: 'Facade Consultant',
        notes: 'Pending final thermal performance sign-off for argon-filled low-E triple glazing panels on South Facade.',
        status: 'under_review',
        hash: 'a3f599x0e1b299cspec802a31',
        changesSummary: [
          'Upgraded glass SHGC target from 0.28 to 0.24 for high solar exposure zones',
          'Added wind pressure design value 3.5 kPa for high zone'
        ],
        qrPayload: {
          docId: 'SPEC-802-A',
          version: '3.1',
          timestamp: '2026-07-29T08:15:00Z',
          hash: 'a3f599x0e1b299cspec802a31',
          status: 'under_review',
          project: 'Amithi Tower Project',
          discipline: 'Architectural'
        }
      },
      {
        version: '3.0',
        uploadedAt: '2026-07-01T10:00:00Z',
        uploadedBy: 'Arthur Pendelton',
        role: 'Facade Consultant',
        notes: 'Issued specification document v3.0.',
        status: 'superseded',
        hash: 'a3f522x0e1b299cspec802a30',
        approvedBy: 'David Chen',
        approvedAt: '2026-07-02T11:00:00Z',
        changesSummary: ['Previous facade specification baseline'],
        qrPayload: {
          docId: 'SPEC-802-A',
          version: '3.0',
          timestamp: '2026-07-01T10:00:00Z',
          hash: 'a3f522x0e1b299cspec802a30',
          status: 'superseded',
          project: 'Amithi Tower Project',
          discipline: 'Architectural'
        }
      }
    ]
  },
  {
    id: 'RFI-082-S',
    title: 'RFI #82 - Clarification on PT Tendon Clash at Slab Duct Sleeves',
    category: 'RFIs',
    discipline: 'Structural',
    project: 'Amithi Tower Project',
    currentVersion: '1.1',
    location: 'Level 14 - Grid B-4 to B-6',
    status: 'approved',
    updatedAt: '2026-07-27T16:45:00Z',
    tags: ['Clash', 'RFI', 'Level 14', 'Post-Tension'],
    assignedTo: 'Marcus Vance',
    reviewStage: 'Issued for Construction',
    versions: [
      {
        version: '1.1',
        uploadedAt: '2026-07-27T16:45:00Z',
        uploadedBy: 'Marcus Vance',
        role: 'Lead Structural Engineer',
        notes: 'Official RFI Response approved. Tendons diverted 150mm. See updated drawing DRG-1001-A v2.3.',
        status: 'approved',
        hash: 'a3f588r0e1b299crfi082s11',
        approvedBy: 'David Chen',
        approvedAt: '2026-07-27T17:30:00Z',
        changesSummary: ['RFI official resolution confirmed with sketch SK-S104-01'],
        qrPayload: {
          docId: 'RFI-082-S',
          version: '1.1',
          timestamp: '2026-07-27T16:45:00Z',
          hash: 'a3f588r0e1b299crfi082s11',
          status: 'approved',
          project: 'Amithi Tower Project',
          discipline: 'Structural'
        }
      }
    ]
  },
  {
    id: 'SUB-401-C',
    title: 'Submittal #401 - Structural Steel Grade S350 & Weld Test Certificates',
    category: 'Submittals',
    discipline: 'Structural',
    project: 'Amithi Tower Project',
    currentVersion: '2.0',
    location: 'Podium Level 3 - Canopy Roof Steelwork',
    status: 'approved',
    updatedAt: '2026-07-20T10:00:00Z',
    tags: ['Steel', 'Mill Certificate', 'Weld Test', 'Podium'],
    assignedTo: 'Carlos Ruiz (Quality Manager)',
    reviewStage: 'Issued for Construction',
    versions: [
      {
        version: '2.0',
        uploadedAt: '2026-07-20T10:00:00Z',
        uploadedBy: 'Carlos Ruiz',
        role: 'Quality Manager',
        notes: 'Resubmitted with third-party ultrasonic non-destructive testing (NDT) report. Approved as noted.',
        status: 'approved',
        hash: 'a3f544s0e1b299csub401c20',
        approvedBy: 'Marcus Vance',
        approvedAt: '2026-07-20T14:00:00Z',
        changesSummary: ['Attached NDT Weld Certificate #W-9921 from Certified Lab'],
        qrPayload: {
          docId: 'SUB-401-C',
          version: '2.0',
          timestamp: '2026-07-20T10:00:00Z',
          hash: 'a3f544s0e1b299csub401c20',
          status: 'approved',
          project: 'Amithi Tower Project',
          discipline: 'Structural'
        }
      }
    ]
  },
  {
    id: 'INS-904-F',
    title: 'Fire Protection Sprinkler Pressure Test & Inspection Record',
    category: 'Inspection Records',
    discipline: 'Fire Protection',
    project: 'Amithi Tower Project',
    currentVersion: '1.0',
    location: 'Tower High Zone - Floors 20 to 35',
    status: 'approved',
    updatedAt: '2026-07-25T15:00:00Z',
    tags: ['Fire', 'Hydrostatic', 'Pressure Test', 'Inspection'],
    assignedTo: 'Inspector Tom Higgins',
    reviewStage: 'Issued for Construction',
    versions: [
      {
        version: '1.0',
        uploadedAt: '2026-07-25T15:00:00Z',
        uploadedBy: 'Tom Higgins',
        role: 'Field Inspector',
        notes: '2-hour hydrostatic test at 200 PSI completed with zero pressure drop. Certified clean.',
        status: 'approved',
        hash: 'a3f555i0e1b299cins904f10',
        approvedBy: 'David Chen',
        approvedAt: '2026-07-25T16:30:00Z',
        changesSummary: ['200 PSI Hydrostatic pressure test passed with sign-off'],
        qrPayload: {
          docId: 'INS-904-F',
          version: '1.0',
          timestamp: '2026-07-25T15:00:00Z',
          hash: 'a3f555i0e1b299cins904f10',
          status: 'approved',
          project: 'Amithi Tower Project',
          discipline: 'Fire Protection'
        }
      }
    ]
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogItem[] = [
  {
    id: 'LOG-9901',
    timestamp: '2026-07-29T08:42:10Z',
    docId: 'DRG-1001-A',
    docTitle: 'Level 14 Floor Framing & Slab Reinforcement Plan',
    action: 'QR_SCAN_SUPERSEDED_ALERT',
    user: 'Jake Peralta',
    role: 'Site Superintendent',
    details: 'SCANNED OBSOLETE VERSION v2.2 on site! System blocked field work and flagged alert with link to approved v2.3.',
    ipAddress: '198.51.100.42',
    device: 'Field Rugged Tablet (Site Cam #2)'
  },
  {
    id: 'LOG-9902',
    timestamp: '2026-07-29T08:15:00Z',
    docId: 'SPEC-802-A',
    docTitle: 'Unitized Glass Curtain Wall Spec',
    action: 'VERSION_UPGRADE',
    user: 'Arthur Pendelton',
    role: 'Facade Consultant',
    details: 'Uploaded revision v3.1. Previous QR codes for v3.0 automatically invalidated.',
    ipAddress: '203.0.113.19',
    device: 'Desktop Workstation'
  },
  {
    id: 'LOG-9903',
    timestamp: '2026-07-28T16:00:00Z',
    docId: 'DRG-1001-A',
    docTitle: 'Level 14 Floor Framing & Slab Reinforcement Plan',
    action: 'APPROVAL_GRANTED',
    user: 'David Chen',
    role: 'Project Director',
    details: 'Approved drawing v2.3 following RFI-082 clearance. Issued for construction.',
    ipAddress: '198.51.100.1',
    device: 'Mobile Web App'
  },
  {
    id: 'LOG-9904',
    timestamp: '2026-07-28T14:35:00Z',
    docId: 'DRG-1001-A',
    docTitle: 'Level 14 Floor Framing & Slab Reinforcement Plan',
    action: 'STICKER_PRINTED',
    user: 'Marcus Vance',
    role: 'Lead Structural Engineer',
    details: 'Generated 12 physical QR verification stickers for Level 14 site plan tables.',
    ipAddress: '198.51.100.12',
    device: 'Desktop Workstation'
  },
  {
    id: 'LOG-9905',
    timestamp: '2026-07-26T11:22:00Z',
    docId: 'DRG-2004-M',
    docTitle: 'HVAC Chiller Piping & Plant Room Layout',
    action: 'QR_SCAN_VERIFIED',
    user: 'Sarah Jenkins',
    role: 'MEP Lead',
    details: 'Verified drawing v1.4 status on site. Status: CURRENT ✓.',
    ipAddress: '198.51.100.88',
    device: 'Site Scanner Phone'
  }
];
