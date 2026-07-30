import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Upload, 
  FileText, 
  QrCode, 
  Download, 
  Printer, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  FileSpreadsheet, 
  FileCode, 
  Building2, 
  User, 
  Calendar, 
  ShieldCheck, 
  Sparkles,
  FileCheck,
  ClipboardList,
  DollarSign,
  AlertCircle,
  FilePlus,
  RefreshCw,
  Hash,
  Sliders,
  CheckSquare,
  Square,
  FileDigit,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { ConstructionDocument, Discipline, DocumentCategory, DocumentStatus, UserRole, Project } from '../types';
import { generateDocumentQRCode } from '../utils/qrUtils';

interface DocumentCreatorHubProps {
  onAddNewDocument: (newDoc: ConstructionDocument) => void;
  userRole: UserRole;
  onOpenStickerModal: (doc: ConstructionDocument) => void;
  projects?: Project[];
}

export type CreatableDocType = 
  | 'RFI'
  | 'PERMIT_TO_WORK'
  | 'QAQC_CHECKLIST'
  | 'TOOLBOX_TALK'
  | 'PROFORMA_INVOICE'
  | 'DOC_RELEASE'
  | 'VENDOR_APPLICATION'
  | 'HRTS_REQUEST'
  | 'DOC_REVIEW'
  | 'MEETING_MINUTES'
  | 'HAZARD_ASSESSMENT'
  | 'SITE_INSPECTION'
  | 'NCR'
  | 'CHANGE_ORDER'
  | 'SUBMITTAL'
  | 'METHOD_STATEMENT'
  | 'BOQ_ESTIMATE'
  | 'CERTIFICATE';

export const DocumentCreatorHub: React.FC<DocumentCreatorHubProps> = ({
  onAddNewDocument,
  userRole,
  onOpenStickerModal,
  projects = [],
}) => {
  const [activeMode, setActiveMode] = useState<'create' | 'upload'>('create');
  const [selectedDocType, setSelectedDocType] = useState<CreatableDocType>('RFI');

  // Page Layout & Print Setup
  const [paperSize, setPaperSize] = useState<'a4' | 'letter' | 'legal' | 'landscape'>('a4');
  const [pageMargin, setPageMargin] = useState<'standard' | 'narrow' | 'wide'>('standard');
  const [showPageBreaks, setShowPageBreaks] = useState<boolean>(true);

  // Common Meta Fields
  const [docId, setDocId] = useState('RFI-2026-004');
  const [docTitle, setDocTitle] = useState('RFI: Facade Anchor Bracket Conflict at L18 Slab Edge');
  const [discipline, setDiscipline] = useState<Discipline>('Structural');
  const [project, setProject] = useState<string>(projects[0]?.name || 'Amithi Tower High-Rise');
  const [contractor, setContractor] = useState('Apex Curtain Wall Ltd');
  const [location, setLocation] = useState('Level 18 Grid Line B-4');
  const [sheetNumber, setSheetNumber] = useState('S-18-04');
  const [notes, setNotes] = useState('Urgent verification required prior to concrete pour.');

  // Specialized Fields for Image-Based Form Formats
  // 1. Permit To Work (PTW)
  const [ptwPermitNo, setPtwPermitNo] = useState('PTW-SCAF-2026-881');
  const [ptwDuration, setPtwDuration] = useState('30/07/2026 (07:00 to 18:00)');
  const [ptwWatcher, setPtwWatcher] = useState('Robert Vance (Safety Watcher)');
  const [ptwCrewCount, setPtwCrewCount] = useState('6 Operatives');
  const [ptwActivities, setPtwActivities] = useState<string[]>([
    'Erection of scaffolds',
    'Free standing scaffolds',
    'Complex loading bays'
  ]);
  const [ptwChecklist, setPtwChecklist] = useState<Record<number, boolean>>({
    1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true,
    9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true, 16: true,
    17: true, 18: true, 19: true, 20: true, 21: true, 22: true, 23: true, 24: true
  });

  // 2. QA/QC Masonry Checklist
  const [qaCompletedBy, setQaCompletedBy] = useState('Apex Masonry Contracting Ltd');
  const [qaCheckedBy, setQaCheckedBy] = useState('Amithi Power QAQC Lead');

  // 3. Pro Forma Invoice
  const [invNumber, setInvNumber] = useState('PFI-2026-9021');
  const [invCustomer, setInvCustomer] = useState('Amithi Power Consultants Ltd');
  const [invFreight, setInvFreight] = useState('Sea Freight / Containerized');
  const [invPortOrigin, setInvPortOrigin] = useState('Port of Hamburg');
  const [invPortDischarge, setInvPortDischarge] = useState('Port of Seattle / Pier 91');
  const [invItems, setInvItems] = useState([
    { part: 'CW-8810', desc: 'Unitized Glass Panel 1.5m x 3.2m Low-E Triple', qty: 120, rate: 850, tax: 8.5 },
    { part: 'CW-8820', desc: 'Structural Silicone Weather Sealant Drums', qty: 15, rate: 220, tax: 8.5 },
    { part: 'CW-8830', desc: 'Aluminum Bracket Embed Anchors Grade T6', qty: 480, rate: 45, tax: 8.5 }
  ]);

  // 4. Document Release & Review
  const [relRefNo, setRelRefNo] = useState('REL-2026-009');
  const [relPurpose, setRelPurpose] = useState('Issued for Construction Clearance');
  const [relDocAs, setRelDocAs] = useState<'Draft' | 'Final'>('Final');
  const [relDocFor, setRelDocFor] = useState('Main Contractor Site Exec');
  const [relReviewer, setRelReviewer] = useState('David Chen (Design Manager)');

  // 5. Vendor Application
  const [venName, setVenName] = useState('Apex Structural Solutions Inc');
  const [venTaxId, setVenTaxId] = useState('98-4720192');
  const [venOrgType, setVenOrgType] = useState('Corporation');
  const [venBank, setVenBank] = useState('JPMorgan Chase Bank (Acct: *****4829)');

  // 6. Minutes of Meeting (MOM)
  const [momNumber, setMomNumber] = useState('MOM-2026-014');
  const [momAttendees, setMomAttendees] = useState('Client Rep, Structural Lead, QA/QC Inspector, Safety Officer');
  const [momActionItems, setMomActionItems] = useState([
    { sr: 1, topic: 'Tower L18 Slab Rebar Clash', action: 'Divert PT tendons 150mm as per SK-18-B', responsible: 'Marcus Vance', target: '31/07/2026', status: 'In Progress' },
    { sr: 2, topic: 'Facade Sealant Sample Test', action: 'Submit third-party adhesion test report', responsible: 'Apex Curtain Wall', target: '02/08/2026', status: 'Pending' }
  ]);

  // General RFI / NCR fields
  const [costImpact, setCostImpact] = useState('$12,500.00');
  const [scheduleImpact, setScheduleImpact] = useState('3 Days');
  const [severity, setSeverity] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('High');
  const [specRef, setSpecRef] = useState('Section 08800 - Glass Glazing & Anchors');
  const [questionText, setQuestionText] = useState('Structural embed plate fouls post-tensioning anchor head at Grid B4. Request revised bracket geometry or offset approval.');
  const [suggestedSolution, setSuggestedSolution] = useState('Fabricate custom 12mm cranked adapter plate as per detail SK-18-B.');

  // Upload state
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessingUpload, setIsProcessingUpload] = useState(false);

  // Live Auto-Stamped QR Code & Barcode
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [barcodeHash, setBarcodeHash] = useState<string>('ISO-978142-2026-VER');

  useEffect(() => {
    const freshHash = `a3f9-${Math.floor(100000 + Math.random() * 900000)}-${docId}`;
    setBarcodeHash(freshHash);

    const payload = {
      docId,
      version: '1.0',
      timestamp: new Date().toISOString(),
      hash: freshHash,
      status: 'approved' as DocumentStatus,
      project,
      discipline,
    };

    generateDocumentQRCode(payload).then((url) => {
      setQrCodeDataUrl(url);
    });
  }, [docId, discipline, project]);

  const handleTypeChange = (type: CreatableDocType) => {
    setSelectedDocType(type);
    const randNum = Math.floor(100 + Math.random() * 900);
    switch (type) {
      case 'RFI':
        setDocId(`RFI-2026-${randNum}`);
        setDocTitle('Request for Information: Structural Embed Clearance');
        setDiscipline('Structural');
        break;
      case 'PERMIT_TO_WORK':
        setDocId(`PTW-2026-${randNum}`);
        setDocTitle('Permit to Work: Scaffolding Erection & High Risk Work');
        setDiscipline('Safety');
        break;
      case 'QAQC_CHECKLIST':
        setDocId(`QCK-2026-${randNum}`);
        setDocTitle('QA/QC Inspection Checklist: Masonry & Block Walls');
        setDiscipline('Civil');
        break;
      case 'TOOLBOX_TALK':
        setDocId(`TBT-2026-${randNum}`);
        setDocTitle('Weekly Safety Meeting: Glazing & Hand/Finger Safety');
        setDiscipline('Safety');
        break;
      case 'PROFORMA_INVOICE':
        setDocId(`PFI-2026-${randNum}`);
        setDocTitle('Pro Forma Commercial Construction Invoice');
        setDiscipline('General');
        break;
      case 'DOC_RELEASE':
        setDocId(`REL-2026-${randNum}`);
        setDocTitle('Document Release & Design Revision Form');
        setDiscipline('Architectural');
        break;
      case 'VENDOR_APPLICATION':
        setDocId(`VND-2026-${randNum}`);
        setDocTitle('Vendor Subcontractor Qualification Application');
        setDiscipline('General');
        break;
      case 'HRTS_REQUEST':
        setDocId(`SRV-2026-${randNum}`);
        setDocTitle('Engineering Print & Technical Service Request');
        setDiscipline('General');
        break;
      case 'DOC_REVIEW':
        setDocId(`REV-2026-${randNum}`);
        setDocTitle('Document Review & Technical Approval Form');
        setDiscipline('Structural');
        break;
      case 'MEETING_MINUTES':
        setDocId(`MOM-2026-${randNum}`);
        setDocTitle('Minutes of Construction Progress Meeting #14');
        setDiscipline('General');
        break;
      case 'HAZARD_ASSESSMENT':
        setDocId(`HZD-2026-${randNum}`);
        setDocTitle('Demolition & Confined Space Hazard Assessment');
        setDiscipline('Safety');
        break;
      case 'SITE_INSPECTION':
        setDocId(`INS-2026-${randNum}`);
        setDocTitle('Daily Field Quality & Rebar Inspection Log');
        setDiscipline('Civil');
        break;
      case 'NCR':
        setDocId(`NCR-2026-${randNum}`);
        setDocTitle('Non-Conformance Report: Unapproved Welding Rod Grade');
        setDiscipline('Structural');
        setSeverity('Critical');
        break;
      case 'CHANGE_ORDER':
        setDocId(`CO-2026-${randNum}`);
        setDocTitle('Variation Order: Additional Acoustic Glazing Spec');
        setDiscipline('Architectural');
        break;
      case 'SUBMITTAL':
        setDocId(`SUB-2026-${randNum}`);
        setDocTitle('Submittal Transmittal: Aluminum Curtain Wall Test Reports');
        setDiscipline('Architectural');
        break;
      case 'METHOD_STATEMENT':
        setDocId(`RAMS-2026-${randNum}`);
        setDocTitle('Method Statement & Risk Assessment: Tower Crane Erection');
        setDiscipline('Safety');
        break;
      case 'BOQ_ESTIMATE':
        setDocId(`BOQ-2026-${randNum}`);
        setDocTitle('Bill of Quantities: MEP First Fix Package');
        setDiscipline('MEP');
        break;
      case 'CERTIFICATE':
        setDocId(`COC-2026-${randNum}`);
        setDocTitle('Certificate of Conformity & Material Compliance');
        setDiscipline('General');
        break;
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setIsProcessingUpload(true);

      const nameWithoutExt = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      const ext = file.name.split('.').pop()?.toUpperCase() || 'CAD';

      setTimeout(() => {
        setDocTitle(`[Uploaded ${ext}] ${nameWithoutExt}`);
        setDocId(`UPL-${ext}-${Math.floor(1000 + Math.random() * 9000)}`);
        setIsProcessingUpload(false);
      }, 600);
    }
  };

  const handleCreateDocumentSubmit = () => {
    const timestamp = new Date().toISOString();
    const categoryMapping: Record<CreatableDocType, DocumentCategory> = {
      RFI: 'RFIs',
      PERMIT_TO_WORK: 'Inspection Records',
      QAQC_CHECKLIST: 'Inspection Records',
      TOOLBOX_TALK: 'Inspection Records',
      PROFORMA_INVOICE: 'Specifications',
      DOC_RELEASE: 'Submittals',
      VENDOR_APPLICATION: 'Submittals',
      HRTS_REQUEST: 'Specifications',
      DOC_REVIEW: 'Submittals',
      MEETING_MINUTES: 'Specifications',
      HAZARD_ASSESSMENT: 'Inspection Records',
      SITE_INSPECTION: 'Inspection Records',
      NCR: 'Inspection Records',
      CHANGE_ORDER: 'Change Orders',
      SUBMITTAL: 'Submittals',
      METHOD_STATEMENT: 'Specifications',
      BOQ_ESTIMATE: 'Specifications',
      CERTIFICATE: 'Submittals',
    };

    const newDoc: ConstructionDocument = {
      id: docId,
      title: docTitle,
      category: activeMode === 'upload' ? 'Drawings' : categoryMapping[selectedDocType],
      discipline,
      project,
      currentVersion: '1.0',
      sheetNumber,
      location,
      status: 'approved',
      updatedAt: timestamp,
      tags: [selectedDocType.toLowerCase(), discipline.toLowerCase(), 'auto-stamped'],
      assignedTo: `${userRole} (Jonathan Higgins)`,
      reviewStage: 'Issued for Construction',
      versions: [
        {
          version: '1.0',
          uploadedAt: timestamp,
          uploadedBy: `${userRole}`,
          role: userRole,
          notes: notes || 'Generated natively with embedded QR/Barcode verification sticker.',
          status: 'approved',
          hash: barcodeHash,
          approvedBy: 'VerifyDoc ISO Engine',
          approvedAt: timestamp,
          changesSummary: ['Native document creation & automatic sticker stamping'],
          qrPayload: {
            docId,
            version: '1.0',
            timestamp,
            hash: barcodeHash,
            status: 'approved',
            project,
            discipline,
          },
        },
      ],
    };

    onAddNewDocument(newDoc);
    alert(`Success! Document "${docTitle}" created with ISO 19650 QR & Barcode verification stamp!`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Banner Header */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              DOCUMENT CREATION & AUTO-STAMPING HUB
            </span>
            <span className="text-xs text-slate-500">ISO 19650 Title Block & Stamp Generator</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 mt-2">
            Create Native Forms or Upload Engineering Artifacts
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Generate Permits to Work, QA/QC Checklists, Pro Forma Invoices, RFIs, Release Forms, Minutes of Meeting, or upload CAD/BIM/Excel files with instant QR/Barcode verification stamps.
          </p>
        </div>

        {/* Mode Switch Tabs */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center space-x-1 border border-slate-200 shrink-0">
          <button
            onClick={() => setActiveMode('create')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeMode === 'create'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FilePlus className="w-4 h-4" />
            <span>Create Native Form</span>
          </button>

          <button
            onClick={() => setActiveMode('upload')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeMode === 'upload'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Upload & Auto-Stamp</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Form Controls (Left) vs Realtime Auto-Stamped Document Preview Sheet (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Controls & Field Selection */}
        <div className="lg:col-span-5 space-y-5">
          {activeMode === 'create' ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                  <ClipboardList className="w-4 h-4 text-blue-600" />
                  <span>Select Document Template</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-400">18 Form Templates Active</span>
              </div>

              {/* Document Type Selector Chips */}
              <div className="grid grid-cols-2 gap-2 text-xs max-h-[220px] overflow-y-auto pr-1">
                {[
                  { id: 'RFI', label: 'RFI (Request for Info)', icon: FileText },
                  { id: 'PERMIT_TO_WORK', label: 'Permit to Work (PTW)', icon: ShieldCheck },
                  { id: 'QAQC_CHECKLIST', label: 'QA/QC Masonry Checklist', icon: CheckSquare },
                  { id: 'TOOLBOX_TALK', label: 'Tool Box Talk / Safety', icon: Calendar },
                  { id: 'PROFORMA_INVOICE', label: 'Pro Forma Invoice', icon: DollarSign },
                  { id: 'DOC_RELEASE', label: 'Document Release Form', icon: FileCheck },
                  { id: 'VENDOR_APPLICATION', label: 'Vendor Qualification', icon: User },
                  { id: 'DOC_REVIEW', label: 'Document Review Form', icon: FilePlus },
                  { id: 'MEETING_MINUTES', label: 'Minutes of Meeting (MOM)', icon: ClipboardList },
                  { id: 'HAZARD_ASSESSMENT', label: 'Hazard Safety Assessment', icon: AlertTriangle },
                  { id: 'SITE_INSPECTION', label: 'Site Inspection Log', icon: FileCheck },
                  { id: 'NCR', label: 'Non-Conformance Report', icon: AlertCircle },
                  { id: 'CHANGE_ORDER', label: 'Variation Order', icon: DollarSign },
                  { id: 'SUBMITTAL', label: 'Submittal Cover', icon: Layers },
                  { id: 'METHOD_STATEMENT', label: 'RAMS Method Statement', icon: ShieldCheck },
                  { id: 'BOQ_ESTIMATE', label: 'Bill of Quantities (BOQ)', icon: FileSpreadsheet },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedDocType === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleTypeChange(item.id as CreatableDocType)}
                      className={`p-2 rounded-xl border text-left flex items-center space-x-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 border-blue-500 text-blue-900 font-bold ring-1 ring-blue-400'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                      <span className="text-[11px] leading-tight truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Form Fields */}
              <div className="pt-2 border-t border-slate-100 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Doc Ref / ID *</label>
                    <input
                      type="text"
                      value={docId}
                      onChange={(e) => setDocId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono font-bold text-slate-800 focus:bg-white focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Discipline *</label>
                    <select
                      value={discipline}
                      onChange={(e) => setDiscipline(e.target.value as Discipline)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-bold text-slate-800 focus:bg-white focus:border-blue-500"
                    >
                      <option value="Architectural">Architectural</option>
                      <option value="Structural">Structural</option>
                      <option value="MEP">MEP</option>
                      <option value="Civil">Civil</option>
                      <option value="Fire Protection">Fire Protection</option>
                      <option value="Safety">Safety</option>
                      <option value="General">General</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Target Project *</label>
                  <select
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-bold text-slate-900 focus:bg-white focus:border-blue-500"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.projectNumber} - {p.name}
                      </option>
                    ))}
                    {!projects.some(p => p.name === project) && (
                      <option value={project}>{project}</option>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Document Subject / Title *</label>
                  <input
                    type="text"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-bold text-slate-900 focus:bg-white focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Company / Subcontractor</label>
                    <input
                      type="text"
                      value={contractor}
                      onChange={(e) => setContractor(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:bg-white focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Location / Grid</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:bg-white focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Specialized Input Fields by Type */}
                {selectedDocType === 'PERMIT_TO_WORK' && (
                  <div className="space-y-2 bg-amber-50/60 p-3 rounded-xl border border-amber-200">
                    <span className="text-[10px] font-extrabold uppercase text-amber-800 block">Permit to Work Details</span>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-slate-600 font-medium">Watcher Name</label>
                        <input
                          type="text"
                          value={ptwWatcher}
                          onChange={(e) => setPtwWatcher(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded p-1.5 text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-600 font-medium">Duration & Time</label>
                        <input
                          type="text"
                          value={ptwDuration}
                          onChange={(e) => setPtwDuration(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded p-1.5 text-slate-800"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {selectedDocType === 'PROFORMA_INVOICE' && (
                  <div className="space-y-2 bg-emerald-50/60 p-3 rounded-xl border border-emerald-200">
                    <span className="text-[10px] font-extrabold uppercase text-emerald-800 block">Invoice Shipping Details</span>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-slate-600 font-medium">Customer Bill To</label>
                        <input
                          type="text"
                          value={invCustomer}
                          onChange={(e) => setInvCustomer(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded p-1.5 text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-600 font-medium">Port of Discharge</label>
                        <input
                          type="text"
                          value={invPortDischarge}
                          onChange={(e) => setInvPortDischarge(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded p-1.5 text-slate-800"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Sign-off / Reviewer Notes</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:bg-white focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* Upload Mode Panel */
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                  <Upload className="w-4 h-4 text-blue-600" />
                  <span>Upload Engineering File (CAD, BIM, Excel, PDF)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Drag and drop DWG, DXF, RVT, IFC, XLSX, or PDF. Verification stamp will be auto-attached.
                </p>
              </div>

              <div className="border-2 border-dashed border-blue-200 hover:border-blue-400 bg-blue-50/30 rounded-2xl p-8 text-center space-y-3 transition-colors cursor-pointer relative">
                <input
                  type="file"
                  onChange={handleFileUpload}
                  accept=".dwg,.dxf,.rvt,.ifc,.pdf,.xlsx,.csv,.docx,.png,.jpg"
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                  <FileCode className="w-6 h-6 stroke-[2]" />
                </div>

                <div>
                  <p className="font-bold text-sm text-slate-900">
                    {uploadedFile ? uploadedFile.name : 'Click or Drag files to upload'}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {uploadedFile 
                      ? `${(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready for Stamping` 
                      : 'Supports DWG, DXF, RVT, IFC, XLSX, PDF (Up to 100MB)'}
                  </p>
                </div>

                {isProcessingUpload && (
                  <div className="flex items-center justify-center space-x-2 text-xs text-blue-600 font-bold">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing file & generating QR verification sticker...</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Trigger Buttons */}
          <div className="flex items-center justify-end space-x-3">
            <button
              onClick={handleCreateDocumentSubmit}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 px-6 rounded-xl shadow-md transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save & Publish to Document Register</span>
            </button>
          </div>
        </div>

        {/* Right Column: Real-Time Auto-Stamped Official Document Preview & Page Setup */}
        <div className="lg:col-span-7 space-y-4">
          {/* Page Setup Controls Bar */}
          <div className="bg-slate-900 text-white p-3 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs shadow-md print:hidden">
            <div className="flex items-center space-x-3">
              <span className="font-bold text-amber-400 flex items-center space-x-1.5">
                <Sliders className="w-4 h-4" />
                <span>Page Layout & Margins</span>
              </span>

              {/* Paper Size Selector */}
              <div className="flex items-center space-x-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
                <span className="text-[10px] text-slate-400 pl-1 font-mono">Size:</span>
                {(['a4', 'letter', 'legal', 'landscape'] as const).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setPaperSize(sz)}
                    className={`px-2 py-1 rounded text-[10px] font-bold uppercase cursor-pointer ${
                      paperSize === sz ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              {/* Page Margins Selector */}
              <div className="flex items-center space-x-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
                <span className="text-[10px] text-slate-400 pl-1 font-mono">Margin:</span>
                {(['standard', 'narrow', 'wide'] as const).map((mg) => (
                  <button
                    key={mg}
                    onClick={() => setPageMargin(mg)}
                    className={`px-2 py-1 rounded text-[10px] font-bold uppercase cursor-pointer ${
                      pageMargin === mg ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {mg}
                  </button>
                ))}
              </div>
            </div>

            {/* Print Trigger */}
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrint}
                className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Export PDF</span>
              </button>
            </div>
          </div>

          {/* Printable Document Sheet Container */}
          <div className="overflow-x-auto bg-slate-200 p-4 rounded-2xl flex justify-center">
            <div 
              id="printable-sheet" 
              className={`bg-white border-2 border-slate-900 shadow-2xl text-slate-900 font-sans space-y-4 print:shadow-none print:border-black ${
                paperSize === 'letter' ? 'paper-letter' : paperSize === 'legal' ? 'paper-legal' : paperSize === 'landscape' ? 'paper-landscape' : 'paper-a4'
              } ${
                pageMargin === 'narrow' ? 'margin-narrow' : pageMargin === 'wide' ? 'margin-wide' : 'margin-standard'
              } ${showPageBreaks ? 'page-break-guide' : ''}`}
            >
              {/* Document Header Branding */}
              <div className="border-b-2 border-slate-900 pb-3 flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="bg-slate-900 text-white text-[10px] font-black px-2 py-0.5 rounded tracking-wider uppercase">
                      VERIFYDOC OFFICIAL TRANSMITTAL
                    </span>
                    <span className="font-mono text-xs text-blue-800 font-extrabold bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      ISO 19650-2
                    </span>
                  </div>
                  <h3 className="font-black text-base text-slate-900 uppercase mt-1 tracking-tight">
                    ELECTRO METAL PRESSING / AMITHI POWER CONSULTANTS
                  </h3>
                  <p className="text-[10px] text-slate-600 font-medium">
                    Technical Engineering & Inspection Document Control • Tel: +1 (206) 474-8843 • Info@amithipower.com
                  </p>
                </div>

                <div className="text-right border-l-2 border-slate-900 pl-3">
                  <span className="inline-block bg-emerald-100 text-emerald-900 border border-emerald-400 font-black text-xs px-2 py-0.5 rounded uppercase tracking-wider">
                    ✓ ISSUED FOR CONST.
                  </span>
                  <span className="block text-[9px] font-mono text-slate-500 mt-0.5 font-bold">STAMP VERIFIED</span>
                </div>
              </div>

              {/* Document Metadata Grid */}
              <div className="grid grid-cols-3 gap-2 bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-mono">
                <div>
                  <span className="text-[9px] text-slate-500 uppercase font-bold block">DOC ID / REF:</span>
                  <span className="font-extrabold text-blue-700 text-xs">{docId}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 uppercase font-bold block">PROJECT:</span>
                  <span className="font-bold text-slate-800 truncate block">{project}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 uppercase font-bold block">DISCIPLINE:</span>
                  <span className="font-bold text-slate-800">{discipline}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 uppercase font-bold block">CONTRACTOR:</span>
                  <span className="font-medium text-slate-800">{contractor}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 uppercase font-bold block">LOCATION:</span>
                  <span className="font-medium text-slate-800">{location}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 uppercase font-bold block">DATE:</span>
                  <span className="font-bold text-slate-800">{new Date().toLocaleDateString('en-GB')}</span>
                </div>
              </div>

              {/* RENDER TEMPLATE CONTENT ACCORDING TO TYPE */}

              {/* 1. PERMIT TO WORK (PTW) SCAFFOLDING & CRITICAL RISK */}
              {selectedDocType === 'PERMIT_TO_WORK' && (
                <div className="space-y-3 text-xs">
                  <div className="bg-amber-50 border border-amber-300 rounded-lg p-2.5 space-y-1">
                    <h4 className="font-black text-xs uppercase text-amber-900">SECTION I: PERMIT REQUEST & ACTIVITIES</h4>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <p><strong>Permit No:</strong> {ptwPermitNo}</p>
                      <p><strong>Duration:</strong> {ptwDuration}</p>
                      <p><strong>Watcher:</strong> {ptwWatcher}</p>
                      <p><strong>Crew Strength:</strong> {ptwCrewCount}</p>
                    </div>
                  </div>

                  <div className="border border-slate-300 rounded-lg p-2 space-y-1">
                    <span className="font-extrabold text-[10px] uppercase text-slate-600 block">SAFETY REQUIREMENT CHECKLIST (24-POINT AUDIT)</span>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px]">
                      {[
                        '1. Safety Induction Completed', '2. Exclusion Zone Established', '3. Appropriate PPEs Worn', '4. Fall Protection Equipment Inspection',
                        '5. MSRA Approved & Communicated', '6. Radio/Site Communication Active', '7. Working Platform Boarded', '8. Temporary Works Register Logged',
                        '9. Tools Tethered / Inspected', '10. Dedicated Safety Supervisor', '11. Adverse Weather Protocol', '12. Housekeeping Maintained',
                        '13. Edge Protection Intact', '14. Penetrations Covered/Marked', '15. Safe Access/Ladder Secured', '16. Certified Lifting Points',
                        '17. Third Party Inspection Certs', '18. Tag Lines in Use', '19. Toe Boards Installed', '20. Underground Services Scanned',
                        '21. Fire Extinguisher Standby', '22. Competency Card Verified', '23. Engineered Drawing On-Site', '24. Ground Capacity Verified'
                      ].map((chk, i) => (
                        <div key={i} className="flex items-center space-x-1 border-b border-slate-100 py-0.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span className="truncate">{chk}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 2. QA/QC MASONRY CHECKLIST */}
              {selectedDocType === 'QAQC_CHECKLIST' && (
                <div className="space-y-3 text-xs">
                  <h4 className="font-extrabold text-xs text-slate-900 uppercase border-b border-slate-200 pb-1">
                    QA/QC INSPECTION CHECKLIST - BLOCK & MASONRY WALLS
                  </h4>
                  <table className="w-full border-collapse border border-slate-300 text-[10px]">
                    <thead>
                      <tr className="bg-slate-100 text-slate-800">
                        <th className="border border-slate-300 p-1 text-left w-8">#</th>
                        <th className="border border-slate-300 p-1 text-left">Inspection Description</th>
                        <th className="border border-slate-300 p-1 text-center w-12">Yes</th>
                        <th className="border border-slate-300 p-1 text-center w-12">No</th>
                        <th className="border border-slate-300 p-1 text-left">Comments</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: 1, desc: 'Layout completed & verified against engineered architectural drawings' },
                        { id: 2, desc: 'Independent benchmarks established on slab' },
                        { id: 3, desc: 'Approved masonry blocks and mortar mix on site' },
                        { id: 4, desc: 'Slab substructure clean, level, and structural load capable' },
                        { id: 5, desc: 'Reinforcing bar (rebar) starter bars correctly positioned' },
                        { id: 6, desc: 'Header details & precast lintels inspected' },
                        { id: 7, desc: 'Temporary bracing & lateral stability installed' },
                        { id: 8, desc: 'Walls installed true, plumb, and aligned to grid' }
                      ].map((row) => (
                        <tr key={row.id} className="border-b border-slate-200">
                          <td className="border border-slate-300 p-1 font-mono font-bold">{row.id}</td>
                          <td className="border border-slate-300 p-1">{row.desc}</td>
                          <td className="border border-slate-300 p-1 text-center text-emerald-700 font-bold">✓</td>
                          <td className="border border-slate-300 p-1 text-center text-slate-300">-</td>
                          <td className="border border-slate-300 p-1 text-slate-500">Passed site check</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* 3. PRO FORMA INVOICE */}
              {selectedDocType === 'PROFORMA_INVOICE' && (
                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2 border border-slate-200 rounded text-[10px]">
                    <div>
                      <p className="font-bold text-slate-700">CUSTOMER (BILL TO):</p>
                      <p className="font-semibold text-slate-900">{invCustomer}</p>
                      <p className="text-slate-500">Amithi Tower Project Phase 2</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-700">SHIPPING DETAILS:</p>
                      <p>Freight: {invFreight}</p>
                      <p>Discharge: {invPortDischarge}</p>
                    </div>
                  </div>

                  <table className="w-full border-collapse border border-slate-300 text-[10px]">
                    <thead>
                      <tr className="bg-slate-800 text-white">
                        <th className="p-1 border text-left">Part No</th>
                        <th className="p-1 border text-left">Description</th>
                        <th className="p-1 border text-right">Qty</th>
                        <th className="p-1 border text-right">Rate</th>
                        <th className="p-1 border text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invItems.map((item, i) => (
                        <tr key={i} className="border-b">
                          <td className="p-1 border font-mono font-bold">{item.part}</td>
                          <td className="p-1 border">{item.desc}</td>
                          <td className="p-1 border text-right font-mono">{item.qty}</td>
                          <td className="p-1 border text-right font-mono">${item.rate}.00</td>
                          <td className="p-1 border text-right font-mono font-bold">${(item.qty * item.rate).toLocaleString()}.00</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* DEFAULT SUBJECT & NOTES BOX */}
              {selectedDocType !== 'PERMIT_TO_WORK' && selectedDocType !== 'QAQC_CHECKLIST' && selectedDocType !== 'PROFORMA_INVOICE' && (
                <div className="border border-slate-200 rounded-lg p-3 space-y-2 bg-white text-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-1">
                    <span className="font-bold text-[10px] uppercase text-slate-500">DOCUMENT CLAUSES & FIELD INSTRUCTIONS</span>
                    <span className="text-[10px] font-mono font-bold text-slate-400">Sheet Ref: {sheetNumber}</span>
                  </div>

                  <h4 className="font-extrabold text-xs text-slate-900">{docTitle}</h4>

                  {selectedDocType === 'RFI' && (
                    <div className="text-[11px] space-y-1.5 bg-blue-50/40 p-2.5 rounded border border-blue-100">
                      <p><strong>Question / Request:</strong> {questionText}</p>
                      <p className="text-slate-600 italic"><strong>Suggested Solution:</strong> {suggestedSolution}</p>
                    </div>
                  )}

                  <p className="text-[11px] text-slate-600">
                    <strong>Reviewer Notes & Action Items:</strong> {notes}
                  </p>
                </div>
              )}

              {/* Embedded QR Code + Barcode ISO Verification Title Block Sticker */}
              <div className="bg-slate-900 text-white p-3 rounded-xl space-y-2.5 shadow-md avoid-break">
                <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                  <div className="flex items-center space-x-2">
                    <QrCode className="w-3.5 h-3.5 text-blue-400" />
                    <span className="font-mono text-[10px] font-bold text-blue-300">ISO 19650 VERIFICATION STAMP</span>
                  </div>
                  <span className="text-[9px] font-mono text-slate-400">BARCODE SYNCED</span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="bg-white p-1.5 rounded shrink-0">
                    {qrCodeDataUrl ? (
                      <img src={qrCodeDataUrl} alt="ISO QR Stamp" className="w-16 h-16 object-contain" />
                    ) : (
                      <div className="w-16 h-16 bg-slate-200 text-slate-500 text-[8px] flex items-center justify-center">QR Code</div>
                    )}
                  </div>

                  <div className="flex-1 font-mono text-[10px] space-y-1">
                    <div className="flex justify-between text-slate-400 text-[9px]">
                      <span>HASH:</span>
                      <span className="text-blue-400 font-bold">{barcodeHash.substring(0, 16)}</span>
                    </div>

                    <div className="bg-white p-1 rounded flex items-center justify-between h-6 overflow-hidden">
                      {[...Array(28)].map((_, i) => (
                        <div
                          key={i}
                          className={`bg-slate-900 h-full ${i % 3 === 0 ? 'w-1' : 'w-0.5'}`}
                        />
                      ))}
                    </div>

                    <div className="text-[8px] text-slate-400 text-center font-bold">
                      *{barcodeHash.toUpperCase()}*
                    </div>
                  </div>
                </div>

                <div className="pt-1.5 border-t border-slate-800 text-[9px] text-slate-400 flex items-center justify-between">
                  <span>Scan QR on-site before executing work.</span>
                  <span className="font-mono font-bold text-emerald-400">STATUS: APPROVED</span>
                </div>
              </div>

              {/* Signatures & Approval Footer */}
              <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-slate-600 border-t border-slate-200 avoid-break">
                <div>
                  <p className="font-bold text-slate-800">Issued By: {userRole}</p>
                  <p className="text-[9px] text-slate-400">Jonathan Higgins (Lead Control)</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800">System Hash Verified</p>
                  <p className="text-[9px] text-emerald-700 font-bold">✓ ISO 19650 Passed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
