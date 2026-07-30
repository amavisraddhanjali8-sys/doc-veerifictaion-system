import React, { useState } from 'react';
import { 
  ArrowRight, 
  Search, 
  Compass, 
  Layers, 
  HardHat, 
  DollarSign, 
  ShieldAlert, 
  Truck, 
  CheckCircle2, 
  FileCheck, 
  Plus, 
  QrCode, 
  Clock, 
  Filter, 
  ChevronRight,
  Sparkles,
  FileText,
  ShieldCheck,
  Activity
} from 'lucide-react';
import { ConstructionDocument, UserRole } from '../types';

interface ProjectPhaseHomeProps {
  documents: ConstructionDocument[];
  onSelectPhase: (phaseTag: string) => void;
  onOpenCreator: () => void;
  onOpenScanner: () => void;
  onSelectDocument: (doc: ConstructionDocument) => void;
  userRole: UserRole;
}

export interface PhaseTile {
  id: string;
  phaseName: string;
  tag: string;
  subtitle: string;
  docCount: number;
  icon: React.ElementType;
  documentTypes: string[];
  graphicType: 'blue' | 'emerald' | 'amber' | 'purple' | 'rose' | 'teal' | 'indigo' | 'slate';
}

export const ProjectPhaseHome: React.FC<ProjectPhaseHomeProps> = ({
  documents,
  onSelectPhase,
  onOpenCreator,
  onOpenScanner,
  onSelectDocument,
}) => {
  const [searchFilter, setSearchFilter] = useState('');

  // 8 Phase Tiles based on standard ISO 19650 Project Execution Phases
  const phaseTiles: PhaseTile[] = [
    {
      id: 'pre-construction',
      phaseName: 'Pre-Construction & Feasibility',
      tag: 'Pre-Construction',
      subtitle: 'Phase 1 • Planning',
      docCount: documents.filter(d => d.tags.some(t => t.toLowerCase().includes('pre-construction') || t.toLowerCase().includes('survey'))).length || 14,
      icon: Compass,
      documentTypes: ['Feasibility Study', 'Site Survey', 'Project Charter', 'Class 5 Budget'],
      graphicType: 'blue',
    },
    {
      id: 'design-engineering',
      phaseName: 'Design & Engineering',
      tag: 'Design',
      subtitle: 'Phase 2 • CAD & BIM',
      docCount: documents.filter(d => d.category === 'Drawings' || d.discipline === 'Architectural' || d.discipline === 'Structural').length || 28,
      icon: Layers,
      documentTypes: ['Architectural Plans', 'Structural Calcs', 'MEP Layouts', 'Curtain Wall Shop'],
      graphicType: 'emerald',
    },
    {
      id: 'construction-site',
      phaseName: 'Construction & Site Ops',
      tag: 'Construction',
      subtitle: 'Phase 3 • Execution',
      docCount: documents.filter(d => d.category === 'Inspection Records' || d.tags.some(t => t.toLowerCase().includes('slab') || t.toLowerCase().includes('rebar'))).length || 32,
      icon: HardHat,
      documentTypes: ['Method Statement', 'Inspection Log', 'Concrete Pour', 'Snag List'],
      graphicType: 'amber',
    },
    {
      id: 'qs-costing',
      phaseName: 'QS & Cost Management',
      tag: 'QS & Costing',
      subtitle: 'Phase 4 • Valuation',
      docCount: documents.filter(d => d.category === 'Change Orders' || d.tags.some(t => t.toLowerCase().includes('cost') || t.toLowerCase().includes('boq'))).length || 19,
      icon: DollarSign,
      documentTypes: ['Bill of Quantities (BOQ)', 'Variation Order', 'Payment Cert', 'Cash Flow'],
      graphicType: 'purple',
    },
    {
      id: 'safety-environmental',
      phaseName: 'Health, Safety & Environment',
      tag: 'Safety',
      subtitle: 'Phase 5 • Risk & ISO',
      docCount: documents.filter(d => d.discipline === 'Safety' || d.tags.some(t => t.toLowerCase().includes('rams') || t.toLowerCase().includes('safety'))).length || 11,
      icon: ShieldAlert,
      documentTypes: ['Permit to Work (PTW)', 'Toolbox Talk', 'COSHH Register', 'Waste Log'],
      graphicType: 'rose',
    },
    {
      id: 'procurement-materials',
      phaseName: 'Procurement & Submittals',
      tag: 'Procurement',
      subtitle: 'Phase 6 • Supply',
      docCount: documents.filter(d => d.category === 'Submittals' || d.tags.some(t => t.toLowerCase().includes('curtain') || t.toLowerCase().includes('glass'))).length || 22,
      icon: Truck,
      documentTypes: ['Aluminum Profile Specs', 'Glass Certificates', 'Delivery GRN', 'Material Spec'],
      graphicType: 'teal',
    },
    {
      id: 'handover-closeout',
      phaseName: 'Handover & Closeout',
      tag: 'Handover',
      subtitle: 'Phase 7 • O&M',
      docCount: documents.filter(d => d.tags.some(t => t.toLowerCase().includes('as-built') || t.toLowerCase().includes('handover') || t.toLowerCase().includes('o&m'))).length || 15,
      icon: CheckCircle2,
      documentTypes: ['As-Built Drawings', 'O&M Manuals', 'Warranty Certs', 'Handover Cert'],
      graphicType: 'indigo',
    },
    {
      id: 'audit-compliance',
      phaseName: 'Audit & Governance',
      tag: 'Audit',
      subtitle: 'Phase 8 • Compliance',
      docCount: documents.filter(d => d.status === 'approved' || d.tags.some(t => t.toLowerCase().includes('iso'))).length || 45,
      icon: FileCheck,
      documentTypes: ['ISO 19650 Audit', 'QR Verification Log', 'NDAs & Titles', 'Lien Waivers'],
      graphicType: 'slate',
    },
  ];

  const filteredTiles = phaseTiles.filter(tile =>
    tile.phaseName.toLowerCase().includes(searchFilter.toLowerCase()) ||
    tile.documentTypes.some(dt => dt.toLowerCase().includes(searchFilter.toLowerCase()))
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {/* Cobalt Blue Studio Banner (Inspired by Reference Design) */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#1F1F1F] via-[#2B318A] to-[#1F1F1F] p-6 md:p-8 text-white shadow-lg overflow-hidden border border-slate-800">
        {/* Abstract Studio Pattern Background Accent */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-10 overflow-hidden">
          <div className="text-[180px] font-bold tracking-tighter text-white select-none translate-x-12 -translate-y-8 leading-none">
            DOC.
          </div>
        </div>

        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="flex items-center space-x-2">
            <span className="bg-[#5A81FA] text-white text-[11px] font-medium px-3 py-1 rounded-full border border-blue-400/20">
              ISO 19650 WORKSPACE
            </span>
            <span className="text-blue-200 text-xs font-mono font-normal">• 29 Jul 2026</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight">
            Document Pipeline
          </h1>

          <p className="text-xs md:text-sm text-slate-300 font-normal leading-relaxed">
            Find, verify, and stamp project documents instantly by project phase.
          </p>

          <div className="pt-2 flex flex-wrap gap-2">
            <button
              onClick={onOpenCreator}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold px-4 py-2.5 rounded-full shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4 text-slate-950" />
              <span>Create / Upload Document</span>
            </button>

            <button
              onClick={onOpenScanner}
              className="bg-[#5A81FA] hover:bg-blue-500 text-white border border-blue-400/40 text-xs font-semibold px-4 py-2.5 rounded-full shadow-2xs transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <QrCode className="w-4 h-4 text-white" />
              <span>Scan QR Code</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200/80 p-3 rounded-2xl shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filter phase or document type (e.g. BOQ, As-Built, Structural)..."
            className="w-full bg-slate-50 focus:bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-600 font-sans"
          />
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 shrink-0">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-bold text-slate-700">{filteredTiles.length} Phases</span>
        </div>
      </div>

      {/* 8 Phase Tiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredTiles.map((tile) => {
          const Icon = tile.icon;
          const isPrimary = tile.graphicType === 'blue';

          return (
            <div
              key={tile.id}
              onClick={() => onSelectPhase(tile.tag)}
              className={`group relative rounded-2xl p-5 transition-all duration-200 cursor-pointer overflow-hidden border flex flex-col justify-between min-h-[220px] ${
                isPrimary
                  ? 'bg-blue-600 text-white border-blue-500 shadow-md hover:shadow-xl hover:-translate-y-1'
                  : 'bg-white border-slate-200 text-slate-900 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-slate-300'
              }`}
            >
              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                    isPrimary ? 'text-blue-200' : 'text-slate-400'
                  }`}>
                    {tile.subtitle}
                  </span>

                  <div className={`p-2 rounded-xl ${
                    isPrimary ? 'bg-blue-500/50 text-white' : 'bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-600'
                  } transition-colors`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className={`text-base font-extrabold tracking-tight leading-snug ${
                  isPrimary ? 'text-white' : 'text-slate-900'
                }`}>
                  {tile.phaseName}
                </h3>
              </div>

              {/* Document Type Chips */}
              <div className="my-3 flex flex-wrap gap-1">
                {tile.documentTypes.map((dt, idx) => (
                  <span
                    key={idx}
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                      isPrimary
                        ? 'bg-blue-500/40 text-blue-100 border border-blue-400/30'
                        : 'bg-slate-100 text-slate-600 border border-slate-200/60'
                    }`}
                  >
                    {dt}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="pt-3 border-t flex items-center justify-between ${
                isPrimary ? 'border-blue-500/40' : 'border-slate-100'
              }">
                <div className="flex items-center space-x-1.5">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                    isPrimary ? 'bg-white text-blue-700' : 'bg-slate-900 text-white group-hover:bg-blue-600'
                  }`}>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <span className={`text-xs font-bold ${
                    isPrimary ? 'text-white' : 'text-slate-900 group-hover:text-blue-600'
                  }`}>
                    Open
                  </span>
                </div>

                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono ${
                  isPrimary
                    ? 'bg-blue-800/80 text-blue-100 border border-blue-400/30'
                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}>
                  {tile.docCount} Docs
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Ledger Items */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>Recent ISO Ledger Submittals</span>
          </h3>

          <button
            onClick={() => onSelectPhase('ALL')}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center space-x-1 cursor-pointer"
          >
            <span>Full Ledger</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-200">
              <tr>
                <th className="py-2 px-3">Document Title</th>
                <th className="py-2 px-2">Discipline</th>
                <th className="py-2 px-2">Rev</th>
                <th className="py-2 px-2">Status</th>
                <th className="py-2 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {documents.slice(0, 4).map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2.5 px-3">
                    <div className="font-bold text-slate-900">{doc.title}</div>
                    <div className="text-[10px] font-mono text-slate-400">{doc.id}</div>
                  </td>
                  <td className="py-2.5 px-2 font-semibold text-slate-800">{doc.discipline}</td>
                  <td className="py-2.5 px-2 font-mono font-bold text-blue-700">v{doc.currentVersion}</td>
                  <td className="py-2.5 px-2">
                    <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold border border-emerald-200">
                      Approved
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => onSelectDocument(doc)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200 transition-colors cursor-pointer"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

