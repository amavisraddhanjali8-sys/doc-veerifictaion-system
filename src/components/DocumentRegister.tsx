import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  QrCode, 
  GitCompare, 
  Upload, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  FileText, 
  Layers, 
  LayoutGrid, 
  List, 
  Tag, 
  ArrowUpDown,
  Building2,
  ChevronRight,
  Printer
} from 'lucide-react';
import { ConstructionDocument, Discipline, DocumentCategory, DocumentStatus, UserRole, Project } from '../types';

interface DocumentRegisterProps {
  documents: ConstructionDocument[];
  onSelectDocument: (doc: ConstructionDocument) => void;
  onOpenStickerModal: (doc: ConstructionDocument) => void;
  onOpenCompare: (doc: ConstructionDocument) => void;
  onAddNewDocument: (newDoc: ConstructionDocument) => void;
  userRole: UserRole;
  selectedPhase?: string;
  onClearPhaseFilter?: () => void;
  projects?: Project[];
}

export const DocumentRegister: React.FC<DocumentRegisterProps> = ({
  documents,
  onSelectDocument,
  onOpenStickerModal,
  onOpenCompare,
  onAddNewDocument,
  userRole,
  selectedPhase,
  onClearPhaseFilter,
  projects = [],
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Document Form State
  const [newDocId, setNewDocId] = useState('DRG-3001-A');
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newCategory, setNewCategory] = useState<DocumentCategory>('Drawings');
  const [newDiscipline, setNewDiscipline] = useState<Discipline>('Architectural');
  const [newTargetProject, setNewTargetProject] = useState<string>(projects[0]?.name || 'Amithi Tower High-Rise');
  const [newSheetNum, setNewSheetNum] = useState('A-301');
  const [newLocation, setNewLocation] = useState('Level 1 to 40 - Facade');
  const [newNotes, setNewNotes] = useState('Initial issued drawing set');

  // Filter calculations
  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (doc.sheetNumber && doc.sheetNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
      doc.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDiscipline = selectedDiscipline === 'ALL' || doc.discipline === selectedDiscipline;
    const matchesCategory = selectedCategory === 'ALL' || doc.category === selectedCategory;
    const matchesStatus = selectedStatus === 'ALL' || doc.status === selectedStatus;
    const matchesProject = selectedProject === 'ALL' || 
      doc.project.toLowerCase().includes(selectedProject.toLowerCase()) ||
      selectedProject.toLowerCase().includes(doc.project.toLowerCase());

    const matchesPhase = !selectedPhase || selectedPhase === 'ALL' || 
      doc.tags.some(t => t.toLowerCase().includes(selectedPhase.toLowerCase())) ||
      doc.category.toLowerCase().includes(selectedPhase.toLowerCase()) ||
      doc.discipline.toLowerCase().includes(selectedPhase.toLowerCase());

    return matchesSearch && matchesDiscipline && matchesCategory && matchesStatus && matchesProject && matchesPhase;
  });

  const totalCount = documents.length;
  const approvedCount = documents.filter((d) => d.status === 'approved').length;
  const underReviewCount = documents.filter((d) => d.status === 'under_review').length;
  const totalVersionsCount = documents.reduce((acc, d) => acc + d.versions.length, 0);

  const handleCreateDocumentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocId || !newDocTitle) return;

    const timestamp = new Date().toISOString();
    const created: ConstructionDocument = {
      id: newDocId.trim(),
      title: newDocTitle.trim(),
      category: newCategory,
      discipline: newDiscipline,
      project: newTargetProject || 'Amithi Tower High-Rise',
      currentVersion: '1.0',
      sheetNumber: newSheetNum.trim(),
      location: newLocation.trim(),
      status: 'approved',
      updatedAt: timestamp,
      tags: [newCategory.toLowerCase(), newDiscipline.toLowerCase(), 'new-release'],
      assignedTo: `${userRole}`,
      reviewStage: 'Issued for Construction',
      versions: [
        {
          version: '1.0',
          uploadedAt: timestamp,
          uploadedBy: `${userRole}`,
          role: `${userRole}`,
          notes: newNotes || 'Initial revision baseline release',
          status: 'approved',
          hash: `a3f599${Math.floor(100000 + Math.random() * 900000)}doc`,
          approvedBy: 'Doc Control Engine',
          approvedAt: timestamp,
          changesSummary: ['Initial document release'],
          qrPayload: {
            docId: newDocId.trim(),
            version: '1.0',
            timestamp,
            hash: `a3f599${Math.floor(100000 + Math.random() * 900000)}doc`,
            status: 'approved',
            project: newTargetProject || 'Amithi Tower High-Rise',
            discipline: newDiscipline,
          },
        },
      ],
    };

    onAddNewDocument(created);
    setShowAddModal(false);
    // Reset inputs
    setNewDocTitle('');
    setNewDocId(`DRG-${Math.floor(3000 + Math.random() * 1000)}-A`);
  };

  return (
    <div className="space-y-6">
      {/* Top Stat Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Total Controlled Documents</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{totalCount}</h3>
            <p className="text-[11px] text-slate-500 mt-0.5 font-normal">{totalVersionsCount} total tracked revisions</p>
          </div>
          <div className="p-3 bg-blue-50 text-[#5A81FA] border border-blue-100 rounded-2xl">
            <FileText className="w-6 h-6 stroke-[1.75]" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Current Approved Set</p>
            <h3 className="text-2xl font-bold text-emerald-600 mt-1">{approvedCount}</h3>
            <p className="text-[11px] text-emerald-600 mt-0.5 font-normal">
              {Math.round((approvedCount / (totalCount || 1)) * 100)}% verified site ready
            </p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-2xl">
            <CheckCircle2 className="w-6 h-6 stroke-[1.75]" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Pending / Under Review</p>
            <h3 className="text-2xl font-bold text-amber-600 mt-1">{underReviewCount}</h3>
            <p className="text-[11px] text-amber-600 mt-0.5 font-normal">Awaiting consultant sign-off</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 border border-amber-100 rounded-2xl">
            <Clock className="w-6 h-6 stroke-[1.75]" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">QR Codes Active</p>
            <h3 className="text-2xl font-bold text-sky-600 mt-1">{totalCount}</h3>
            <p className="text-[11px] text-sky-600 mt-0.5 font-normal">Instant mobile validation ready</p>
          </div>
          <div className="p-3 bg-sky-50 text-sky-600 border border-sky-100 rounded-2xl">
            <QrCode className="w-6 h-6 stroke-[1.75]" />
          </div>
        </div>
      </div>

      {/* Active Phase Filter Badge Indicator */}
      {selectedPhase && selectedPhase !== 'ALL' && (
        <div className="bg-blue-50 border border-blue-200 text-blue-900 px-4 py-2.5 rounded-full flex items-center justify-between text-xs font-medium shadow-2xs">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#5A81FA] animate-ping"></span>
            <span>Active Project Phase Filter: <strong className="font-semibold">{selectedPhase}</strong></span>
            <span className="text-[#5A81FA] font-normal">({filteredDocs.length} Documents Matched)</span>
          </div>
          {onClearPhaseFilter && (
            <button
              onClick={onClearPhaseFilter}
              className="bg-white hover:bg-blue-100 text-[#5A81FA] px-3 py-1 rounded-full border border-blue-200 transition-colors text-[11px] font-medium cursor-pointer"
            >
              Clear Phase Filter ✕
            </button>
          )}
        </div>
      )}

      {/* Secondary Action Bar */}
      <div className="bg-white border border-slate-200 p-3.5 rounded-2xl shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#5A81FA]" />
            <span>+ Add Migrated Balance</span>
          </button>
          <button 
            onClick={() => alert("Text to Verify SMS broadcast sent to field supervisors.")}
            className="flex items-center space-x-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer"
          >
            <span>📱 Text to Verify</span>
          </button>
          <button 
            onClick={() => alert("Digital Sign-off / Stamping drawer opened.")}
            className="flex items-center space-x-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#5A81FA] px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#5A81FA]" />
            <span>Add Sign-off / Payment</span>
          </button>
        </div>

        <div className="flex items-center space-x-3 text-slate-600 font-normal">
          <div className="flex items-center space-x-1">
            <span className="text-slate-400">Filter by</span>
            <span className="bg-[#F7F8FC] border border-slate-200 px-2.5 py-1 rounded-full text-slate-800 font-medium font-mono text-[11px]">
              0 selected ▾
            </span>
          </div>
          <span className="bg-[#F7F8FC] border border-slate-200 px-3 py-1 rounded-full text-slate-800 font-medium font-mono text-[11px]">
            10 Sep 2026 – 30 Sep 2026
          </span>
        </div>
      </div>

      {/* Reference Aging / Package Breakdown Multi-Column Summary Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead className="text-[10px] text-slate-400 uppercase border-b border-slate-100 pb-2">
            <tr>
              <th className="py-2 px-3 font-bold text-slate-500 font-sans">DRAWING / REVISION PACKAGE</th>
              <th className="py-2 px-2 text-center">0-30</th>
              <th className="py-2 px-2 text-center">31-60</th>
              <th className="py-2 px-2 text-center font-bold text-slate-800">61-90</th>
              <th className="py-2 px-2 text-center">91-120</th>
              <th className="py-2 px-2 text-center">OVER 120</th>
              <th className="py-2 px-2 text-center font-bold text-slate-800">BALANCE</th>
              <th className="py-2 px-2 text-center">CONTRACTED</th>
              <th className="py-2 px-2 text-center">AMOUNT</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700 text-[11px]">
            <tr className="hover:bg-slate-50/60">
              <td className="py-2.5 px-3">
                <div className="font-bold text-slate-900 font-sans">Willie Tanner</div>
                <div className="text-[10px] text-slate-400">384827 • Architectural Package</div>
              </td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center font-bold text-slate-900">$28.00</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center font-bold text-slate-900">$28.00</td>
              <td className="text-center text-slate-400" rowSpan={2}>$28.00</td>
              <td className="text-center text-slate-400" rowSpan={2}>-</td>
            </tr>
            <tr className="hover:bg-slate-50/60 border-b-2 border-slate-100">
              <td className="py-2 px-3 text-slate-500 pl-6 font-sans">Insurance / Subcontractor</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center font-bold text-slate-900">$28.00</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center font-bold text-slate-900">$28.00</td>
            </tr>

            <tr className="hover:bg-slate-50/60">
              <td className="py-2.5 px-3">
                <div className="font-bold text-slate-900 font-sans">Mike Torello</div>
                <div className="text-[10px] text-slate-400">983762 • Structural Package</div>
              </td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center font-bold text-slate-900">$28.00</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center font-bold text-slate-900">$28.00</td>
              <td className="text-center text-slate-400" rowSpan={2}>$268.00</td>
              <td className="text-center text-slate-400" rowSpan={2}>-</td>
            </tr>
            <tr className="hover:bg-slate-50/60">
              <td className="py-2 px-3 text-slate-500 pl-6 font-sans">Insurance / Consultant</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center font-bold text-slate-900">$268.00</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center text-slate-400">-</td>
              <td className="text-center font-bold text-slate-900">$268.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Highlight Metric Cards Row (APPLIED PAYMENTS, BALANCE, NET BALANCE, TOTAL ADJUSTMENTS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-400 tracking-wider">
            <span>APPLIED PAYMENTS</span>
            <FileText className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono">$0.00</div>
          <div className="flex justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-100">
            <span>PATIENT: $0.00</span>
            <span>INSUR: $0.00</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-400 tracking-wider">
            <span>BALANCE</span>
            <FileText className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono">$268.00</div>
          <div className="flex justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-100">
            <span>PATIENT: $0.00</span>
            <span>INSUR: $268.00</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-400 tracking-wider">
            <span>NET BALANCE</span>
            <FileText className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">$268.00</div>
          <div className="text-[10px] text-emerald-600 font-medium">All submittals verified</div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-400 tracking-wider">
            <span>TOTAL ADJUSTMENTS</span>
            <FileText className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono">$0.00</div>
          <div className="text-[10px] text-slate-400">Zero variance detected</div>
        </div>
      </div>

      {/* Filter & Action Toolbar */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search drawings, specs, RFIs, sheet numbers (e.g., S-104), rebar, slab..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>

          {/* Action buttons & View mode toggle */}
          <div className="flex items-center space-x-3 justify-between lg:justify-end">
            <div className="flex items-center bg-slate-100 border border-slate-200 p-1 rounded-lg">
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded text-xs font-semibold cursor-pointer transition-colors ${
                  viewMode === 'table' ? 'bg-blue-600 text-white shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Table View"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded text-xs font-semibold cursor-pointer transition-colors ${
                  viewMode === 'grid' ? 'bg-blue-600 text-white shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Grid Card View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-2 px-4 rounded-lg shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Register New Document</span>
            </button>
          </div>
        </div>

        {/* Category / Discipline Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center space-x-1.5 text-slate-500">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-semibold">Filters:</span>
          </div>

          {/* Project Selector */}
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#5A81FA] cursor-pointer font-medium"
          >
            <option value="ALL">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.name}>
                {p.projectNumber} - {p.name}
              </option>
            ))}
          </select>

          {/* Discipline Selector */}
          <select
            value={selectedDiscipline}
            onChange={(e) => setSelectedDiscipline(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#5A81FA] cursor-pointer font-medium"
          >
            <option value="ALL">All Disciplines</option>
            <option value="Structural">Structural</option>
            <option value="Architectural">Architectural</option>
            <option value="MEP">MEP</option>
            <option value="Civil">Civil</option>
            <option value="Fire Protection">Fire Protection</option>
          </select>

          {/* Category Selector */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#5A81FA] cursor-pointer font-medium"
          >
            <option value="ALL">All Document Types</option>
            <option value="Drawings">Drawings (DRG)</option>
            <option value="Specifications">Specifications (SPEC)</option>
            <option value="RFIs">RFIs (RFI)</option>
            <option value="Submittals">Submittals (SUB)</option>
            <option value="Inspection Records">Inspection Records (INS)</option>
          </select>

          {/* Status Selector */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#5A81FA] cursor-pointer font-medium"
          >
            <option value="ALL">All Statuses</option>
            <option value="approved">Approved (Current)</option>
            <option value="under_review">Under Review</option>
            <option value="superseded">Superseded</option>
          </select>

          {(selectedDiscipline !== 'ALL' || selectedCategory !== 'ALL' || selectedStatus !== 'ALL' || selectedProject !== 'ALL' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedDiscipline('ALL');
                setSelectedCategory('ALL');
                setSelectedStatus('ALL');
                setSelectedProject('ALL');
                setSearchQuery('');
              }}
              className="text-[#5A81FA] hover:underline text-xs font-semibold ml-auto cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Main Document Listing - Table or Grid */}
      {viewMode === 'table' ? (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[11px] border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4 font-bold">Doc ID & Sheet</th>
                  <th className="py-3.5 px-4 font-bold">Document Title & Location</th>
                  <th className="py-3.5 px-4 font-bold">Discipline</th>
                  <th className="py-3.5 px-4 font-bold">Active Ver.</th>
                  <th className="py-3.5 px-4 font-bold">Verification Status</th>
                  <th className="py-3.5 px-4 font-bold">Last Updated</th>
                  <th className="py-3.5 px-4 font-bold text-right">Field Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDocs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400">
                      No matching documents found in register. Try adjusting filters or search terms.
                    </td>
                  </tr>
                ) : (
                  filteredDocs.map((doc) => (
                    <tr
                      key={doc.id}
                      className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                      onClick={() => onSelectDocument(doc)}
                    >
                      <td className="py-3.5 px-4 font-mono">
                        <div className="font-extrabold text-blue-600">{doc.id}</div>
                        {doc.sheetNumber && (
                          <div className="text-[10px] text-slate-500 mt-0.5">Sheet: {doc.sheetNumber}</div>
                        )}
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="font-bold text-slate-900 line-clamp-1 group-hover:text-[#5A81FA] transition-colors">
                          {doc.title}
                        </div>
                        <div className="text-[11px] text-slate-500 line-clamp-1 mt-1 flex flex-wrap items-center gap-1.5">
                          <span className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-md border border-slate-200 font-medium text-[10px] inline-flex items-center space-x-1">
                            <Building2 className="w-3 h-3 text-slate-400" />
                            <span>{doc.project}</span>
                          </span>
                          <span>• {doc.location || 'Site Wide'}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200 font-medium text-[11px]">
                          {doc.discipline}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-mono font-black text-blue-600 text-sm">
                        v{doc.currentVersion}
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded text-[10px] font-extrabold tracking-wider uppercase ${
                            doc.status === 'approved'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : doc.status === 'under_review'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}
                        >
                          {doc.status === 'approved' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                          {doc.status === 'under_review' && <Clock className="w-3 h-3 text-amber-600" />}
                          {doc.status === 'superseded' && <AlertTriangle className="w-3 h-3 text-rose-600" />}
                          <span>
                            {doc.status === 'approved' ? '✓ CURRENT' : doc.status === 'under_review' ? '🟡 REVIEW' : '❌ OBSOLETE'}
                          </span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-[11px] text-slate-500">
                        {new Date(doc.updatedAt).toLocaleDateString()}
                      </td>

                      <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => onOpenStickerModal(doc)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                            title="Generate Printable QR Sticker"
                          >
                            <Printer className="w-4 h-4" />
                          </button>

                          {doc.versions.length > 1 && (
                            <button
                              onClick={() => onOpenCompare(doc)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                              title="Compare Drawing Revisions"
                            >
                              <GitCompare className="w-4 h-4" />
                            </button>
                          )}

                          <button
                            onClick={() => onSelectDocument(doc)}
                            className="flex items-center space-x-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-2.5 py-1.5 rounded-lg border border-blue-200 transition-colors cursor-pointer"
                          >
                            <span>Inspect</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grid Card View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              onClick={() => onSelectDocument(doc)}
              className="bg-white border border-slate-200 hover:border-blue-300 p-5 rounded-2xl flex flex-col justify-between space-y-4 shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/80">
                    {doc.id} {doc.sheetNumber ? `(${doc.sheetNumber})` : ''}
                  </span>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                      doc.status === 'approved'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : doc.status === 'under_review'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    {doc.status === 'approved' ? '✓ CURRENT' : '🟡 REVIEW'}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
                  {doc.title}
                </h3>

                <p className="text-xs text-slate-500 line-clamp-1">
                  📍 {doc.location || 'Site Wide'}
                </p>

                <div className="flex items-center space-x-2 text-xs">
                  <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200 text-[11px]">
                    {doc.discipline}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="font-mono font-bold text-blue-600">Ver v{doc.currentVersion}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs" onClick={(e) => e.stopPropagation()}>
                <span className="text-slate-400 text-[11px]">
                  Updated {new Date(doc.updatedAt).toLocaleDateString()}
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onOpenStickerModal(doc)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                    title="Print QR Title Block Sticker"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onSelectDocument(doc)}
                    className="flex items-center space-x-1 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-200 transition-colors"
                  >
                    <span>View</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Register New Document Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full text-slate-800 shadow-xl overflow-hidden my-8 p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span>Register New Document in ISO 19650 Repository</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded text-slate-400 hover:text-slate-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateDocumentSubmit} className="space-y-4 mt-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Document ID *</label>
                  <input
                    type="text"
                    value={newDocId}
                    onChange={(e) => setNewDocId(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-mono text-blue-600 font-bold focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Sheet Number</label>
                  <input
                    type="text"
                    value={newSheetNum}
                    onChange={(e) => setNewSheetNum(e.target.value)}
                    placeholder="e.g. A-301"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Target Project *</label>
                <select
                  value={newTargetProject}
                  onChange={(e) => setNewTargetProject(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-slate-800 focus:border-[#5A81FA] focus:bg-white focus:outline-none"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.projectNumber} - {p.name}
                    </option>
                  ))}
                  {!projects.some(p => p.name === newTargetProject) && (
                    <option value={newTargetProject}>{newTargetProject}</option>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Document Title *</label>
                <input
                  type="text"
                  value={newDocTitle}
                  onChange={(e) => setNewDocTitle(e.target.value)}
                  required
                  placeholder="e.g. Level 20 High-Rise Floor Layout & Core Shear Wall Details"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-[#5A81FA] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Document Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as DocumentCategory)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-blue-500 focus:bg-white focus:outline-none"
                  >
                    <option value="Drawings">Drawings (DRG)</option>
                    <option value="Specifications">Specifications (SPEC)</option>
                    <option value="RFIs">RFIs (RFI)</option>
                    <option value="Submittals">Submittals (SUB)</option>
                    <option value="Inspection Records">Inspection Records (INS)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Engineering Discipline</label>
                  <select
                    value={newDiscipline}
                    onChange={(e) => setNewDiscipline(e.target.value as Discipline)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-blue-500 focus:bg-white focus:outline-none"
                  >
                    <option value="Architectural">Architectural</option>
                    <option value="Structural">Structural</option>
                    <option value="MEP">MEP</option>
                    <option value="Civil">Civil</option>
                    <option value="Fire Protection">Fire Protection</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Site Location / Grid Zone</label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="e.g. Tower Core Grid Line A-1 to C-10"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Initial Version Notes</label>
                <textarea
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end space-x-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Save & Generate QR Code
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
