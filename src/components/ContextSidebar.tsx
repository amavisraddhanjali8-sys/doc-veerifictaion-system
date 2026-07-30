import React from 'react';
import { 
  Building2, 
  FileText, 
  AlertTriangle, 
  Calendar, 
  ChevronRight, 
  Users, 
  CheckCircle2, 
  ShieldAlert, 
  Sparkles,
  ExternalLink,
  MapPin,
  Clock,
  UserCheck
} from 'lucide-react';
import { ConstructionDocument, UserRole } from '../types';

interface ContextSidebarProps {
  selectedDoc: ConstructionDocument | null;
  totalDocsCount: number;
  userRole: UserRole;
  openScanner: () => void;
  openDocDetail: (doc: ConstructionDocument) => void;
  recentDocuments: ConstructionDocument[];
}

export const ContextSidebar: React.FC<ContextSidebarProps> = ({
  selectedDoc,
  totalDocsCount,
  userRole,
  openScanner,
  openDocDetail,
  recentDocuments,
}) => {
  // Default doc if none is explicitly focused
  const doc = selectedDoc || recentDocuments[0];

  return (
    <aside className="w-72 lg:w-80 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 overflow-y-auto text-xs font-sans select-none shadow-2xs">
      {/* Upper Context & Profile Content */}
      <div className="p-4 space-y-4">
        {/* Project & Document Profile Header */}
        <div className="border-b border-slate-100 pb-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold text-[#5A81FA] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              PROJECT CONTEXT
            </span>
            <span className="text-[10px] text-slate-400 font-mono">ID: 384827</span>
          </div>

          <div>
            <h2 className="font-bold text-slate-900 text-sm leading-tight">
              Amithi Tower High-Rise
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5 font-normal">42 Floors • Structural & MEP Package</p>
          </div>
        </div>

        {/* Selected Entity / Document Quick Info Panel */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
            <span className="font-extrabold text-slate-800 text-[11px]">Selected Drawing</span>
            {doc && (
              <span className="font-mono font-bold text-blue-700 bg-white px-1.5 py-0.5 rounded border border-slate-200 text-[10px]">
                {doc.id}
              </span>
            )}
          </div>

          {doc ? (
            <div className="space-y-1.5 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Discipline:</span>
                <span className="font-bold text-slate-800">{doc.discipline}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Current Ver:</span>
                <span className="font-mono font-bold text-blue-600">v{doc.currentVersion}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Revision Date:</span>
                <span className="text-slate-700 font-medium">{new Date(doc.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="flex justify-between items-center pt-1 border-t border-slate-200/60">
                <span className="text-slate-500">Status:</span>
                <span className="inline-flex items-center space-x-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[10px] font-bold border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Approved for Const.</span>
                </span>
              </div>
            </div>
          ) : (
            <p className="text-slate-400 text-center py-2 text-[11px]">Select any drawing in table to inspect context.</p>
          )}
        </div>

        {/* Key Metrics KPI Table (Matching Reference Image) */}
        <div className="border border-slate-200 rounded-xl p-3 space-y-2 bg-white">
          <div className="flex items-center justify-between">
            <span className="font-mono font-bold text-[10px] uppercase text-slate-500">CVFD • 01LN1</span>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">Active</span>
          </div>

          <div className="space-y-1.5 pt-1 border-t border-slate-100 font-mono text-[11px]">
            <div className="flex justify-between text-slate-600">
              <span>Total Controlled Docs:</span>
              <span className="font-bold text-slate-900">{totalDocsCount}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Current Verified Set:</span>
              <span className="font-bold text-emerald-600">98.2%</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Open Review Claims:</span>
              <span className="font-bold text-amber-600">4</span>
            </div>
          </div>
        </div>

        {/* Linked Project Stakeholders / Members */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-slate-700 font-bold text-[11px]">
            <div className="flex items-center space-x-1.5">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span>Linked Project Members</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium">Kate Tanner (Doc Lead)</span>
              <span className="text-[10px] text-blue-700 bg-blue-50 px-1 rounded border border-blue-200">Active</span>
            </div>
            <div className="flex items-center justify-between text-slate-500">
              <span>Mark Johnson (GC Super)</span>
              <span className="text-[10px] text-slate-400">Site</span>
            </div>
            <div className="flex items-center justify-between text-slate-500">
              <span>Thornton Structural</span>
              <span className="text-[10px] text-slate-400">Consultant</span>
            </div>
          </div>
        </div>

        {/* Next Inspection / Verification Dates */}
        <div className="space-y-1.5 text-[11px]">
          <div className="flex justify-between items-center text-slate-600">
            <span className="text-slate-500 flex items-center space-x-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>Next Audit Visit:</span>
            </span>
            <span className="font-bold text-slate-800">12 Jun 2026 (CVFD)</span>
          </div>
          <div className="flex justify-between items-center text-slate-600">
            <span className="text-slate-500 flex items-center space-x-1">
              <Calendar className="w-3 h-3 text-slate-400" />
              <span>Last QR Verification:</span>
            </span>
            <span className="font-medium text-slate-700">27 Sep 2026 (CVFD)</span>
          </div>
        </div>

        {/* Light Cream / Yellow Warning Recall Card (Matching Reference Image) */}
        <div className="bg-amber-50/80 border border-amber-200/90 rounded-xl p-3 space-y-2 shadow-2xs">
          <div className="flex items-center justify-between text-[10px] font-extrabold text-amber-800 uppercase tracking-wider">
            <div className="flex items-center space-x-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              <span>RECALL UNSCHEDULED</span>
            </div>
            <span className="text-amber-500">⚠️</span>
          </div>

          <div className="space-y-1 text-[11px]">
            <p className="font-mono text-slate-500 font-semibold text-[10px]">22 Jun 2026</p>
            <p className="font-bold text-slate-900 leading-snug">
              D0274 - bitewings - four radiographic / rebar detailing images
            </p>
          </div>

          <div className="pt-1 flex justify-end">
            <button
              onClick={openScanner}
              className="bg-white border border-amber-300 hover:bg-amber-100 text-amber-900 font-bold text-[11px] px-3 py-1 rounded-lg transition-colors cursor-pointer shadow-2xs"
            >
              Verify On Site
            </button>
          </div>
        </div>
      </div>

      {/* Footer Role & ISO Badge */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between">
        <div className="flex items-center space-x-1.5 text-slate-600 font-medium">
          <UserCheck className="w-3.5 h-3.5 text-slate-500" />
          <span>Role: <strong>{userRole}</strong></span>
        </div>
        <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-200 px-1.5 py-0.5 rounded">
          ISO 19650
        </span>
      </div>
    </aside>
  );
};
