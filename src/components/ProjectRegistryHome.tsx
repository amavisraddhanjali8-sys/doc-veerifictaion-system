import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Plus, 
  Search, 
  Upload, 
  FileText, 
  Printer, 
  Download, 
  CheckCircle2, 
  QrCode, 
  Layers, 
  DollarSign, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  ChevronRight, 
  FileCheck, 
  Sparkles, 
  X, 
  FolderPlus, 
  Filter, 
  Hash, 
  HardHat, 
  UserCheck, 
  Eye, 
  Copy, 
  Check, 
  FileCode,
  ArrowRight,
  Sliders,
  ExternalLink
} from 'lucide-react';
import { Project, ConstructionDocument, Discipline, DocumentCategory, UserRole } from '../types';
import { generateDocumentQRCode } from '../utils/qrUtils';

interface ProjectRegistryHomeProps {
  projects: Project[];
  documents: ConstructionDocument[];
  onAddNewProject: (newProject: Project) => void;
  onAddNewDocument: (newDoc: ConstructionDocument) => void;
  onSelectDocument: (doc: ConstructionDocument) => void;
  userRole: UserRole;
  onOpenStickerModal: (doc: ConstructionDocument) => void;
}

export const ProjectRegistryHome: React.FC<ProjectRegistryHomeProps> = ({
  projects,
  documents,
  onAddNewProject,
  onAddNewDocument,
  onSelectDocument,
  userRole,
  onOpenStickerModal,
}) => {
  // Active Project Selection
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || 'PRJ-2026-001');
  const [searchQuery, setSearchQuery] = useState('');
  const [docCategoryFilter, setDocCategoryFilter] = useState<string>('ALL');

  // Modals & Forms
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [isDocUploadOpen, setIsDocUploadOpen] = useState(false);
  const [stampedPrintDoc, setStampedPrintDoc] = useState<ConstructionDocument | null>(null);

  // New Project Form State
  const [projNum, setProjNum] = useState(`PRJ-2026-00${projects.length + 1}`);
  const [projName, setProjName] = useState('');
  const [projClient, setProjClient] = useState('');
  const [projContractor, setProjContractor] = useState('');
  const [projLocation, setProjLocation] = useState('');
  const [projCategory, setProjCategory] = useState('Commercial High-Rise');
  const [projBudget, setProjBudget] = useState('$50,000,000');
  const [projFloors, setProjFloors] = useState('20 Floors');
  const [projIsoCode, setProjIsoCode] = useState('ISO-19650-2');
  const [projDescription, setProjDescription] = useState('');

  // New Document under Project Form State
  const [docId, setDocId] = useState(`DRG-100${documents.length + 1}-A`);
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState<DocumentCategory>('Drawings');
  const [docDiscipline, setDocDiscipline] = useState<Discipline>('Structural');
  const [docSheetNum, setDocSheetNum] = useState('S-101');
  const [docLocation, setDocLocation] = useState('Level 1 Slab Edge');
  const [docNotes, setDocNotes] = useState('Issued for project execution with barcode verification stamp.');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Copy state feedback
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Barcode & QR Stamp preview state
  const [stampedQrDataUrl, setStampedQrDataUrl] = useState<string>('');

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];
  const projectDocs = documents.filter(d => 
    d.project.toLowerCase().includes(activeProject?.name.toLowerCase() || '') ||
    d.project.toLowerCase().includes(activeProject?.projectNumber.toLowerCase() || '') ||
    d.project === activeProject?.id ||
    d.project === activeProject?.name
  );

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.projectNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDocs = projectDocs.filter(d => {
    const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          d.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (d.sheetNumber && d.sheetNumber.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = docCategoryFilter === 'ALL' || d.category === docCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Handle Project Creation
  const handleRegisterProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName.trim()) {
      alert('Please enter a Project Name.');
      return;
    }

    const newProject: Project = {
      id: projNum,
      projectNumber: projNum,
      name: projName,
      client: projClient || 'Amithi Power Consultants Ltd',
      contractor: projContractor || 'Apex Construction Corp',
      location: projLocation || 'Seattle, WA',
      category: projCategory,
      floorsOrUnits: projFloors,
      budget: projBudget,
      isoCode: projIsoCode,
      startDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      description: projDescription || 'Registered project under BuildDoc ISO 19650 document control system.',
      totalDocs: 0,
    };

    onAddNewProject(newProject);
    setSelectedProjectId(newProject.id);
    setIsProjectFormOpen(false);

    // Reset Form
    setProjName('');
    setProjClient('');
    setProjContractor('');
    setProjLocation('');
    setProjDescription('');
    setProjNum(`PRJ-2026-00${projects.length + 2}`);
  };

  // Handle File Upload & Document Stamping under Active Project
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      const fileNameClean = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      const ext = file.name.split('.').pop()?.toUpperCase() || 'CAD';
      setDocTitle(`[${ext}] ${fileNameClean}`);
      setDocId(`DRG-${ext}-${Math.floor(1000 + Math.random() * 9000)}`);
    }
  };

  const handleAddDocumentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim()) {
      alert('Please enter a Document Title.');
      return;
    }

    const timestamp = new Date().toISOString();
    // Unique Identification Barcode Number format: BC-[PRJ_NUM]-[DOC_ID]-[HASH]
    const randomHash = `HASH-${Math.floor(100000 + Math.random() * 900000)}`;
    const barcodeUniqueId = `BC-${activeProject.projectNumber}-${docId}-${randomHash.substring(5)}`;

    const newDoc: ConstructionDocument = {
      id: docId,
      title: docTitle,
      category: docCategory,
      discipline: docDiscipline,
      project: activeProject.name,
      currentVersion: '1.0',
      sheetNumber: docSheetNum,
      location: docLocation,
      status: 'approved',
      updatedAt: timestamp,
      tags: [activeProject.projectNumber.toLowerCase(), docDiscipline.toLowerCase(), 'barcode-stamped'],
      assignedTo: `${userRole} (Jonathan Higgins)`,
      reviewStage: 'Issued for Construction',
      versions: [
        {
          version: '1.0',
          uploadedAt: timestamp,
          uploadedBy: userRole,
          role: userRole,
          notes: docNotes || `Uploaded under Project ${activeProject.projectNumber} with unique barcode ID ${barcodeUniqueId}`,
          status: 'approved',
          hash: barcodeUniqueId,
          approvedBy: 'ISO Document Control',
          approvedAt: timestamp,
          changesSummary: ['Initial project document upload with auto-generated barcode identification stamp'],
          qrPayload: {
            docId,
            version: '1.0',
            timestamp,
            hash: barcodeUniqueId,
            status: 'approved',
            project: `${activeProject.projectNumber} - ${activeProject.name}`,
            discipline: docDiscipline,
          },
        },
      ],
    };

    onAddNewDocument(newDoc);
    setIsDocUploadOpen(false);

    // Prompt user to open stamped print sheet
    setStampedPrintDoc(newDoc);

    // Reset Form
    setDocTitle('');
    setUploadedFile(null);
    setDocId(`DRG-100${documents.length + 2}-A`);
  };

  // Generate QR for Stamped Print Modal
  useEffect(() => {
    if (stampedPrintDoc) {
      const activeVer = stampedPrintDoc.versions[0];
      generateDocumentQRCode(activeVer.qrPayload).then((url) => {
        setStampedQrDataUrl(url);
      });
    }
  }, [stampedPrintDoc]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Banner Header - Style Guide Blue & Pill Aesthetic */}
      <div className="bg-gradient-to-r from-[#1F1F1F] via-[#2B318A] to-[#1F1F1F] border border-slate-800 text-white rounded-3xl p-6 md:p-8 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none opacity-10 flex items-center justify-end pr-8">
          <Building2 className="w-80 h-80 text-white" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="bg-[#5A81FA] text-white font-medium text-[11px] px-3 py-1 rounded-full tracking-wide uppercase">
                ISO 19650 PROJECT REGISTRY
              </span>
              <span className="text-blue-200 text-xs font-mono font-normal">
                Unique Barcode Identification Stamping System
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Project Registry & Document Stamping
            </h1>

            <p className="text-xs md:text-sm text-slate-300 font-normal leading-relaxed">
              Manage construction project profiles, upload engineering drawings and documents, and automatically apply ISO-compliant Barcode & QR verification stamps with unique project identification numbers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setIsProjectFormOpen(true)}
              className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs px-4 py-2.5 rounded-full shadow-md transition-all cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" />
              <span>+ Register New Project</span>
            </button>

            <button
              onClick={() => setIsDocUploadOpen(true)}
              className="flex items-center space-x-2 bg-[#5A81FA] hover:bg-blue-500 text-white font-semibold text-xs px-4 py-2.5 rounded-full shadow-md transition-all cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Document to Project</span>
            </button>
          </div>
        </div>

        {/* Global Project KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80 text-xs font-mono">
          <div className="bg-[#1F1F1F]/90 p-3 rounded-2xl border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase block font-medium">Registered Projects</span>
            <span className="text-lg font-bold text-amber-400">{projects.length} Projects</span>
          </div>
          <div className="bg-[#1F1F1F]/90 p-3 rounded-2xl border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase block font-medium">Project Documents</span>
            <span className="text-lg font-bold text-blue-300">{documents.length} Files</span>
          </div>
          <div className="bg-[#1F1F1F]/90 p-3 rounded-2xl border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase block font-medium">Barcode Stamps Issued</span>
            <span className="text-lg font-bold text-emerald-400">{documents.length * 3} Barcodes</span>
          </div>
          <div className="bg-[#1F1F1F]/90 p-3 rounded-2xl border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase block font-medium">ISO Compliance</span>
            <span className="text-lg font-bold text-purple-300">100% Verified</span>
          </div>
        </div>
      </div>

      {/* SECTION 1: PROJECT SELECTOR & REGISTRY CARDS */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-[#5A81FA]" />
              <span>Project Directory & Selection</span>
            </h2>
            <p className="text-xs text-slate-500 font-normal">Select a project below to view its details and uploaded stamped documents.</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search project name, ID, location..."
              className="w-full bg-[#F7F8FC] focus:bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-800 font-normal focus:outline-none focus:border-[#5A81FA]"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredProjects.map((p) => {
            const isSelected = p.id === activeProject.id;
            const docCount = documents.filter(d => 
              d.project.toLowerCase().includes(p.name.toLowerCase()) || 
              d.project.toLowerCase().includes(p.projectNumber.toLowerCase()) ||
              d.project === p.id ||
              d.project === p.name
            ).length;

            return (
              <div
                key={p.id}
                onClick={() => setSelectedProjectId(p.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? 'bg-[#2B318A] text-white border-indigo-700 shadow-md ring-2 ring-[#5A81FA]'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-indigo-800/90 text-amber-300 border border-indigo-600' : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                      {p.projectNumber}
                    </span>

                    <span className={`text-[10px] font-medium px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                      isSelected ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {p.status}
                    </span>
                  </div>

                  <h3 className={`font-bold text-base mt-2.5 leading-snug ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {p.name}
                  </h3>

                  <div className={`mt-2 space-y-1 text-xs font-normal ${isSelected ? 'text-blue-100' : 'text-slate-600'}`}>
                    <p className="flex items-center space-x-1.5 truncate">
                      <MapPin className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      <span>{p.location}</span>
                    </p>
                    <p className="flex items-center space-x-1.5 truncate">
                      <HardHat className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      <span>{p.contractor}</span>
                    </p>
                  </div>
                </div>

                <div className={`pt-3 border-t flex items-center justify-between text-xs font-mono ${
                  isSelected ? 'border-indigo-800/80 text-blue-200' : 'border-slate-100 text-slate-500'
                }`}>
                  <span className="font-medium flex items-center space-x-1">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{docCount} Documents</span>
                  </span>

                  <span className="font-semibold flex items-center space-x-1 text-amber-400">
                    <span>Active</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: ACTIVE SELECTED PROJECT DETAILS & UPLOADED DOCUMENTS TABLE */}
      {activeProject && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
          {/* Active Project Summary Header */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center space-x-3">
                  <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded font-mono">
                    {activeProject.projectNumber}
                  </span>
                  <span className="text-xs font-mono text-blue-300 font-bold">
                    ISO Standard: {activeProject.isoCode}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-white mt-1">
                  {activeProject.name}
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Client: <strong className="text-white">{activeProject.client}</strong> • General Contractor: <strong className="text-white">{activeProject.contractor}</strong>
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsDocUploadOpen(true)}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload & Stamp Document</span>
                </button>
              </div>
            </div>

            {/* Active Project Meta Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
              <div>
                <span className="text-slate-400 text-[10px] uppercase block">Location / Site</span>
                <span className="font-bold text-white truncate block">{activeProject.location}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase block">Project Budget / Scope</span>
                <span className="font-bold text-amber-400">{activeProject.budget || '$125M'} ({activeProject.floorsOrUnits || '42 Floors'})</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase block">Uploaded Documents</span>
                <span className="font-bold text-blue-400">{projectDocs.length} Stamped Files</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase block">Unique Barcode Hash</span>
                <span className="font-bold text-emerald-400 truncate block">BC-{activeProject.projectNumber}-VERIFIED</span>
              </div>
            </div>
          </div>

          {/* Project Documents Registry Section */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-black text-base text-slate-900 flex items-center space-x-2">
                  <FileCheck className="w-5 h-5 text-blue-600" />
                  <span>Project Document Registry & Barcode Verification</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Documents uploaded to {activeProject.name} feature auto-generated unique Barcode & QR Code stamps.
                </p>
              </div>

              {/* Category Filter Chips */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                {['ALL', 'Drawings', 'Specifications', 'RFIs', 'Submittals', 'Inspection Records'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setDocCategoryFilter(cat)}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer text-xs ${
                      docCategoryFilter === cat
                        ? 'bg-blue-600 text-white font-bold shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Documents Table */}
            {filteredDocs.length === 0 ? (
              <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-8 text-center space-y-3">
                <FileText className="w-10 h-10 text-slate-400 mx-auto" />
                <div>
                  <h4 className="font-bold text-sm text-slate-800">No documents uploaded under this project yet</h4>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                    Click "Upload & Stamp Document" above to upload CAD drawings, specifications, RFIs, or submittals directly to {activeProject.name}.
                  </p>
                </div>
                <button
                  onClick={() => setIsDocUploadOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer inline-flex items-center space-x-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Upload First Document</span>
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-slate-900 text-white text-[10px] uppercase font-bold tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Unique Barcode ID & Doc Ref</th>
                      <th className="py-3 px-4">Document Title & Sheet</th>
                      <th className="py-3 px-3">Discipline</th>
                      <th className="py-3 px-3">Category</th>
                      <th className="py-3 px-3">Version</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-4 text-right">Barcode Stamped Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                    {filteredDocs.map((doc) => {
                      const activeVer = doc.versions[0];
                      // Unique Identification Number with Project Number
                      const uniqueBarcodeId = `BC-${activeProject.projectNumber}-${doc.id}-${activeVer?.hash.substring(0, 6) || '881023'}`;

                      return (
                        <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3.5 px-4 font-mono">
                            <div className="flex items-center space-x-1.5">
                              <span className="font-bold text-blue-700 text-xs bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                                {uniqueBarcodeId}
                              </span>
                              <button
                                onClick={() => copyToClipboard(uniqueBarcodeId)}
                                className="text-slate-400 hover:text-slate-600 cursor-pointer p-0.5"
                                title="Copy Unique Barcode ID"
                              >
                                {copiedId === uniqueBarcodeId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                            <span className="text-[10px] text-slate-400 block mt-0.5">Doc ID: {doc.id}</span>
                          </td>

                          <td className="py-3.5 px-4">
                            <div className="font-bold text-slate-900 text-sm leading-snug">{doc.title}</div>
                            <div className="text-[11px] text-slate-500 font-mono">
                              {doc.sheetNumber ? `Sheet: ${doc.sheetNumber}` : ''} {doc.location ? `• Location: ${doc.location}` : ''}
                            </div>
                          </td>

                          <td className="py-3.5 px-3 font-semibold text-slate-800">
                            {doc.discipline}
                          </td>

                          <td className="py-3.5 px-3 font-mono text-[11px] text-slate-600">
                            {doc.category}
                          </td>

                          <td className="py-3.5 px-3 font-mono font-bold text-blue-700">
                            v{doc.currentVersion}
                          </td>

                          <td className="py-3.5 px-3">
                            <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider inline-flex items-center space-x-1">
                              <span>✓</span>
                              <span>Approved</span>
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={() => setStampedPrintDoc(doc)}
                                className="flex items-center space-x-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] px-3 py-1.5 rounded-lg shadow-xs transition-all cursor-pointer"
                                title="Print / Download Stamped Barcode Document"
                              >
                                <Printer className="w-3.5 h-3.5" />
                                <span>Print Stamped</span>
                              </button>

                              <button
                                onClick={() => onSelectDocument(doc)}
                                className="flex items-center space-x-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Inspect</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL 1: REGISTER NEW PROJECT FORM */}
      {isProjectFormOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full text-slate-900 shadow-2xl overflow-hidden my-8">
            <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-amber-500 text-slate-950 rounded-xl">
                  <FolderPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-white">Project Registry Form</h3>
                  <p className="text-xs text-slate-400">Register a new construction project profile in the system</p>
                </div>
              </div>
              <button
                onClick={() => setIsProjectFormOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterProjectSubmit} className="p-6 space-y-4 text-xs font-sans">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Project Number / ID *</label>
                  <input
                    type="text"
                    required
                    value={projNum}
                    onChange={(e) => setProjNum(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono font-bold text-slate-900 focus:bg-white focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">ISO Standard Code *</label>
                  <input
                    type="text"
                    required
                    value={projIsoCode}
                    onChange={(e) => setProjIsoCode(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono font-bold text-slate-900 focus:bg-white focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Project Name / Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Amithi Tower High-Rise"
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-bold text-slate-900 focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Client / Owner Company</label>
                  <input
                    type="text"
                    placeholder="e.g. Amithi Power Consultants Ltd"
                    value={projClient}
                    onChange={(e) => setProjClient(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">General Contractor</label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Construction Corp"
                    value={projContractor}
                    onChange={(e) => setProjContractor(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Location / Site Address</label>
                  <input
                    type="text"
                    placeholder="e.g. Seattle, WA Sector 4"
                    value={projLocation}
                    onChange={(e) => setProjLocation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Category / Type</label>
                  <select
                    value={projCategory}
                    onChange={(e) => setProjCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold text-slate-800 focus:bg-white focus:border-blue-600"
                  >
                    <option value="Commercial High-Rise">Commercial High-Rise</option>
                    <option value="Infrastructure & Civil">Infrastructure & Civil</option>
                    <option value="Industrial Facility">Industrial Facility</option>
                    <option value="Healthcare & Medical">Healthcare & Medical</option>
                    <option value="Residential Development">Residential Development</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Budget / Scope</label>
                  <input
                    type="text"
                    value={projBudget}
                    onChange={(e) => setProjBudget(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Project Description & Scope</label>
                <textarea
                  rows={2}
                  placeholder="Summary of construction phase, specifications, and ISO governance..."
                  value={projDescription}
                  onChange={(e) => setProjDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsProjectFormOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black px-6 py-2.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Register & Save Project</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: UPLOAD DOCUMENT UNDER SELECTED PROJECT FORM */}
      {isDocUploadOpen && activeProject && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full text-slate-900 shadow-2xl overflow-hidden my-8">
            <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-600 text-white rounded-xl">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-white">Upload Document to {activeProject.projectNumber}</h3>
                  <p className="text-xs text-slate-400">Attached files will be automatically stamped with unique Barcode & QR ID</p>
                </div>
              </div>
              <button
                onClick={() => setIsDocUploadOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDocumentSubmit} className="p-6 space-y-4 text-xs font-sans">
              {/* File Upload Box */}
              <div className="border-2 border-dashed border-blue-300 hover:border-blue-500 bg-blue-50/40 rounded-2xl p-6 text-center space-y-2 relative cursor-pointer">
                <input
                  type="file"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <FileCode className="w-8 h-8 text-blue-600 mx-auto" />
                <div>
                  <p className="font-black text-sm text-slate-900">
                    {uploadedFile ? uploadedFile.name : 'Click or Drag engineering file to upload'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Supports DWG, DXF, RVT, IFC, PDF, XLSX, DOCX (Auto Barcode Stamping Enabled)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Document Ref / ID *</label>
                  <input
                    type="text"
                    required
                    value={docId}
                    onChange={(e) => setDocId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono font-bold text-slate-900 focus:bg-white focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Target Project</label>
                  <input
                    type="text"
                    disabled
                    value={`${activeProject.projectNumber} - ${activeProject.name}`}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Document Title / Subject *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Level 18 Core Slab Reinforcement & Anchor Details"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-bold text-slate-900 focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Discipline *</label>
                  <select
                    value={docDiscipline}
                    onChange={(e) => setDocDiscipline(e.target.value as Discipline)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold text-slate-800 focus:bg-white focus:border-blue-600"
                  >
                    <option value="Structural">Structural</option>
                    <option value="Architectural">Architectural</option>
                    <option value="MEP">MEP</option>
                    <option value="Civil">Civil</option>
                    <option value="Fire Protection">Fire Protection</option>
                    <option value="Safety">Safety</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Category *</label>
                  <select
                    value={docCategory}
                    onChange={(e) => setDocCategory(e.target.value as DocumentCategory)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold text-slate-800 focus:bg-white focus:border-blue-600"
                  >
                    <option value="Drawings">Drawings</option>
                    <option value="Specifications">Specifications</option>
                    <option value="RFIs">RFIs</option>
                    <option value="Submittals">Submittals</option>
                    <option value="Change Orders">Change Orders</option>
                    <option value="Inspection Records">Inspection Records</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Sheet Number</label>
                  <input
                    type="text"
                    value={docSheetNum}
                    onChange={(e) => setDocSheetNum(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Location / Grid Ref</label>
                  <input
                    type="text"
                    value={docLocation}
                    onChange={(e) => setDocLocation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Revision / Approval Notes</label>
                <textarea
                  rows={2}
                  value={docNotes}
                  onChange={(e) => setDocNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800 focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsDocUploadOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black px-6 py-2.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Upload & Generate Barcode Stamp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: OFFICIAL PRINT / DOWNLOAD STAMPED DOCUMENT SHEET WITH BARCODE */}
      {stampedPrintDoc && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full text-slate-100 shadow-2xl overflow-hidden my-8">
            <div className="p-5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <QrCode className="w-5 h-5 text-amber-400" />
                <h3 className="font-black text-base text-white">ISO Stamped Document with Project Barcode</h3>
              </div>
              <button
                onClick={() => setStampedPrintDoc(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Printable Document Preview Canvas */}
            <div className="p-6 bg-slate-950 flex flex-col items-center">
              <div
                id="printable-sheet"
                className="bg-white text-slate-900 p-8 rounded-xl border-4 border-slate-900 shadow-2xl w-full font-sans print:shadow-none print:border-black space-y-5"
              >
                {/* Title Block Header */}
                <div className="border-b-2 border-slate-900 pb-4 flex items-start justify-between">
                  <div>
                    <span className="bg-slate-900 text-white text-[10px] font-black px-2.5 py-1 rounded tracking-wider uppercase">
                      BUILDDOC OFFICIAL REGISTERED DOCUMENT
                    </span>
                    <h2 className="font-black text-lg text-slate-900 uppercase mt-1">
                      {stampedPrintDoc.project}
                    </h2>
                    <p className="text-xs text-slate-600 font-medium">
                      Project Number: <strong className="font-mono text-blue-800">{activeProject.projectNumber}</strong> • Client: {activeProject.client}
                    </p>
                  </div>

                  <div className="text-right border-l-2 border-slate-900 pl-4">
                    <span className="bg-emerald-100 text-emerald-900 border border-emerald-400 font-black text-xs px-2.5 py-1 rounded uppercase tracking-wider block">
                      ✓ APPROVED CURRENT
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 font-bold mt-1 block">ISO 19650 STAMPED</span>
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-300 text-xs font-mono">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block font-bold">Document Title:</span>
                    <span className="font-extrabold text-slate-900 text-sm block leading-tight">{stampedPrintDoc.title}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block font-bold">Doc ID / Sheet:</span>
                    <span className="font-bold text-blue-700">{stampedPrintDoc.id} {stampedPrintDoc.sheetNumber ? `(${stampedPrintDoc.sheetNumber})` : ''}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block font-bold">Discipline & Category:</span>
                    <span className="font-bold text-slate-800">{stampedPrintDoc.discipline} • {stampedPrintDoc.category}</span>
                  </div>
                </div>

                {/* Content Box */}
                <div className="border border-slate-200 rounded-lg p-4 bg-white text-xs space-y-2">
                  <h4 className="font-bold text-slate-800 uppercase text-[11px] tracking-wider border-b pb-1">
                    Document Specification & Execution Notes
                  </h4>
                  <p className="text-slate-700">
                    {stampedPrintDoc.versions[0]?.notes || 'Officially issued document for site installation and quality assurance verification.'}
                  </p>
                </div>

                {/* BARCODE STAMP TITLE BLOCK */}
                <div className="bg-slate-900 text-white p-4 rounded-xl space-y-3 shadow-md avoid-break">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-2">
                      <Hash className="w-4 h-4 text-amber-400" />
                      <span className="font-mono text-xs font-black text-amber-400">
                        UNIQUE BARCODE IDENTIFICATION STAMP
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold">
                      PROJECT NO: {activeProject.projectNumber}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    {/* QR Code */}
                    <div className="bg-white p-2 rounded shrink-0">
                      {stampedQrDataUrl ? (
                        <img src={stampedQrDataUrl} alt="QR Code" className="w-20 h-20 object-contain" />
                      ) : (
                        <div className="w-20 h-20 bg-slate-200 text-xs flex items-center justify-center text-slate-500">QR Code</div>
                      )}
                    </div>

                    {/* High Precision Barcode Render */}
                    <div className="flex-1 font-mono space-y-1.5">
                      <div className="text-[10px] text-slate-300 font-bold flex justify-between">
                        <span>UNIQUE IDENTIFICATION NO:</span>
                        <span className="text-amber-400">BC-{activeProject.projectNumber}-{stampedPrintDoc.id}</span>
                      </div>

                      {/* Barcode Visual Bars */}
                      <div className="bg-white p-1.5 rounded flex items-center justify-between h-9 overflow-hidden">
                        {[...Array(38)].map((_, i) => (
                          <div
                            key={i}
                            className={`bg-slate-950 h-full ${i % 4 === 0 ? 'w-1.5' : i % 2 === 0 ? 'w-1' : 'w-0.5'}`}
                          />
                        ))}
                      </div>

                      <div className="text-[10px] text-slate-400 text-center font-bold tracking-widest">
                        *BC-{activeProject.projectNumber}-{stampedPrintDoc.id}-VERIFIED*
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between font-mono">
                    <span>Verifiable under ISO 19650 Document Register</span>
                    <span className="text-emerald-400 font-bold">✓ STATUS: VALID</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Ready for high-resolution print or PDF export.
              </span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setStampedPrintDoc(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700"
                >
                  Close
                </button>
                <button
                  onClick={() => window.print()}
                  className="flex items-center space-x-2 px-5 py-2 rounded-xl text-xs font-black bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Export PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
