import React, { useState } from 'react';
import { 
  X, 
  QrCode, 
  History, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Printer, 
  FileText, 
  Tag, 
  GitCompare, 
  ShieldCheck, 
  ExternalLink,
  ChevronRight,
  User,
  Calendar
} from 'lucide-react';
import { ConstructionDocument, DocumentVersion, UserRole } from '../types';
import { generateSHA256Hash } from '../utils/qrUtils';

interface DocumentDetailModalProps {
  document: ConstructionDocument | null;
  onClose: () => void;
  onUploadRevision: (docId: string, newVersionStr: string, notes: string, changes: string[]) => void;
  onOpenStickerModal: (doc: ConstructionDocument, ver?: DocumentVersion) => void;
  onOpenCompare: (doc: ConstructionDocument) => void;
  userRole: UserRole;
}

export const DocumentDetailModal: React.FC<DocumentDetailModalProps> = ({
  document,
  onClose,
  onUploadRevision,
  onOpenStickerModal,
  onOpenCompare,
  userRole,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'upload_new'>('overview');
  const [newVersionInput, setNewVersionInput] = useState<string>('');
  const [notesInput, setNotesInput] = useState<string>('');
  const [changeItemInput, setChangeItemInput] = useState<string>('');
  const [changesList, setChangesList] = useState<string[]>([]);

  if (!document) return null;

  const currentVerObj = document.versions.find(v => v.version === document.currentVersion) || document.versions[0];

  // Auto calculate suggested next version e.g. 2.3 -> 2.4 or 1.0 -> 1.1
  const suggestNextVersion = () => {
    const parts = document.currentVersion.split('.');
    if (parts.length === 2) {
      const major = parseInt(parts[0], 10);
      const minor = parseInt(parts[1], 10);
      return `${major}.${minor + 1}`;
    }
    return `${document.currentVersion}.1`;
  };

  const handleStartUpload = () => {
    setActiveTab('upload_new');
    if (!newVersionInput) {
      setNewVersionInput(suggestNextVersion());
    }
  };

  const handleAddChange = () => {
    if (changeItemInput.trim()) {
      setChangesList([...changesList, changeItemInput.trim()]);
      setChangeItemInput('');
    }
  };

  const handleSubmitNewVersion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVersionInput || !notesInput) return;
    onUploadRevision(
      document.id,
      newVersionInput.trim(),
      notesInput.trim(),
      changesList.length > 0 ? changesList : ['Document revision updated with field modifications']
    );
    setActiveTab('overview');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full text-slate-100 shadow-2xl overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Drawer Header */}
        <div className="p-5 bg-slate-900 border-b border-slate-800 flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className={`p-3 rounded-xl ${
              document.status === 'approved'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                : document.status === 'under_review'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                : 'bg-red-500/10 text-red-400 border border-red-500/30'
            }`}>
              <FileText className="w-6 h-6 stroke-[2]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  {document.id}
                </span>
                {document.sheetNumber && (
                  <span className="font-mono text-xs text-slate-400">Sheet: {document.sheetNumber}</span>
                )}
                <span className={`text-[10px] uppercase font-extrabold px-2 py-0.5 rounded ${
                  document.status === 'approved'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : document.status === 'under_review'
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                  {document.status === 'approved' ? '✓ APPROVED CURRENT' : document.status === 'under_review' ? '🟡 UNDER REVIEW' : '⚠️ SUPERSEDED'}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white mt-1 leading-snug">{document.title}</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {document.discipline} • {document.category} • Location: {document.location || 'Site Wide'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-800 px-5 bg-slate-900/50">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center space-x-2 cursor-pointer ${
              activeTab === 'overview'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Document Overview & QR</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center space-x-2 cursor-pointer ${
              activeTab === 'history'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Version History ({document.versions.length})</span>
          </button>

          <button
            onClick={handleStartUpload}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center space-x-2 cursor-pointer ${
              activeTab === 'upload_new'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload New Revision</span>
          </button>
        </div>

        {/* Modal Body Scroll Container */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'overview' && (
            <>
              {/* Active Version Highlights Card */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Active Version</span>
                    <span className="text-base font-extrabold text-amber-400 font-mono">v{document.currentVersion}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-slate-500 block">Issued / Updated:</span>
                      <span className="font-medium text-slate-200">{new Date(document.updatedAt).toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Assigned Lead:</span>
                      <span className="font-medium text-slate-200">{document.assignedTo || 'Doc Control'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Review Stage:</span>
                      <span className="font-medium text-slate-200">{document.reviewStage || 'Issued for Construction'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Project:</span>
                      <span className="font-medium text-slate-200">{document.project}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <span className="text-xs text-slate-400 block mb-1">Release Notes for v{document.currentVersion}:</span>
                    <p className="text-xs text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800 italic">
                      "{currentVerObj.notes}"
                    </p>
                  </div>

                  {currentVerObj.changesSummary && currentVerObj.changesSummary.length > 0 && (
                    <div>
                      <span className="text-xs text-slate-400 block mb-1">Key Revision Delta:</span>
                      <ul className="list-disc list-inside text-xs text-slate-300 space-y-0.5">
                        {currentVerObj.changesSummary.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Quick QR Sticker Preview Card */}
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2">
                  <div className="p-2 bg-white rounded-lg border-2 border-slate-700 shadow-md">
                    <QrCode className="w-20 h-20 text-slate-950" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    LIVE FIELD QR ENCODED
                  </span>
                  <p className="text-[11px] text-slate-400">
                    Encodes Document ID, Version, Hash & Live Status
                  </p>
                  <button
                    onClick={() => onOpenStickerModal(document, currentVerObj)}
                    className="w-full mt-2 flex items-center justify-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2 px-3 rounded-lg transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print QR Title Block</span>
                  </button>
                </div>
              </div>

              {/* Security & Audit Cryptographic Hash */}
              <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center space-x-2 text-xs text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-bold">Cryptographic SHA-256 Audit Fingerprint:</span>
                </div>
                <p className="text-[11px] font-mono text-slate-400 bg-slate-900 p-2 rounded border border-slate-800/80 break-all select-all">
                  {currentVerObj.hash}
                </p>
                <p className="text-[10px] text-slate-500">
                  Every version upload is permanently sealed with an immutable SHA-256 digital signature to detect unauthorized plan tampering or forged PDF printouts.
                </p>
              </div>

              {/* Tags & Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center space-x-2">
                  <Tag className="w-3.5 h-3.5 text-slate-500" />
                  <div className="flex flex-wrap gap-1">
                    {document.tags.map((t) => (
                      <span key={t} className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded border border-slate-700">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {document.versions.length > 1 && (
                  <button
                    onClick={() => onOpenCompare(document)}
                    className="flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    <GitCompare className="w-4 h-4" />
                    <span>Compare Revision Delta (v{document.versions[1].version} vs v{document.currentVersion})</span>
                  </button>
                )}
              </div>
            </>
          )}

          {activeTab === 'history' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                  Complete Version Revision History Log
                </h3>
                <span className="text-xs text-slate-500">
                  All previous versions are automatically invalidated in QR database
                </span>
              </div>

              <div className="relative border-l-2 border-slate-800 ml-4 space-y-6 pt-2">
                {document.versions.map((ver, idx) => {
                  const isCurrent = ver.version === document.currentVersion && document.status === 'approved';
                  return (
                    <div key={ver.version} className="relative pl-6">
                      {/* Timeline Node Dot */}
                      <div
                        className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 ${
                          isCurrent
                            ? 'bg-emerald-500 border-slate-900 ring-4 ring-emerald-500/20'
                            : 'bg-slate-700 border-slate-900'
                        }`}
                      />

                      <div className="bg-slate-950 border border-slate-800/90 rounded-xl p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono text-sm font-black text-amber-400">
                              v{ver.version}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              isCurrent
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-red-500/20 text-red-400 border border-red-500/30'
                            }`}>
                              {isCurrent ? '✓ CURRENT APPROVED' : '❌ SUPERSEDED / OBSOLETE'}
                            </span>
                          </div>

                          <span className="text-xs text-slate-400 flex items-center space-x-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-500" />
                            <span>{new Date(ver.uploadedAt).toLocaleString()}</span>
                          </span>
                        </div>

                        <div className="text-xs text-slate-300 flex items-center space-x-3">
                          <span className="flex items-center space-x-1 text-slate-400">
                            <User className="w-3.5 h-3.5" />
                            <span>Uploaded by: <strong>{ver.uploadedBy}</strong> ({ver.role})</span>
                          </span>
                          {ver.approvedBy && (
                            <span className="text-emerald-400 font-medium">
                              • Approved by {ver.approvedBy}
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                          {ver.notes}
                        </p>

                        {ver.changesSummary && ver.changesSummary.length > 0 && (
                          <div className="text-[11px] text-slate-400">
                            <span className="font-semibold text-slate-300">Changes in this version:</span>
                            <ul className="list-disc list-inside mt-0.5 space-y-0.5">
                              {ver.changesSummary.map((c, i) => (
                                <li key={i}>{c}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="pt-2 flex items-center justify-between border-t border-slate-900 text-[10px] font-mono text-slate-500">
                          <span className="truncate">Hash: {ver.hash.substring(0, 24)}...</span>
                          <button
                            onClick={() => onOpenStickerModal(document, ver)}
                            className="text-amber-400 hover:underline font-bold flex items-center space-x-1 cursor-pointer"
                          >
                            <QrCode className="w-3 h-3" />
                            <span>View Version QR</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'upload_new' && (
            <form onSubmit={handleSubmitNewVersion} className="space-y-4">
              <div className="bg-amber-500/10 border border-amber-500/30 p-3.5 rounded-xl text-amber-300 text-xs flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Automated QR Version Supersession Rule:</p>
                  <p className="mt-0.5 text-amber-200/90">
                    Publishing a new revision automatically increments the current version from <strong>v{document.currentVersion}</strong> to <strong>v{newVersionInput || suggestNextVersion()}</strong> and immediately invalidates all printed QR codes for previous versions across field sites.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    New Revision Version Number *
                  </label>
                  <input
                    type="text"
                    value={newVersionInput}
                    onChange={(e) => setNewVersionInput(e.target.value)}
                    required
                    placeholder="e.g. 2.4"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-100 font-mono font-bold focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Uploader Name / Role
                  </label>
                  <input
                    type="text"
                    disabled
                    value={`${userRole} (Simulated User)`}
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Revision Notes & Modification Rationale *
                </label>
                <textarea
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  required
                  rows={3}
                  placeholder="Describe why this new drawing/spec version was generated (e.g. Cleared clash at Column B-12 per consultant review)..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                />
              </div>

              {/* Key Delta Bullet List Builder */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Key Change Summary Items (Revision Cloud Callouts)
                </label>
                <div className="flex space-x-2 mb-2">
                  <input
                    type="text"
                    value={changeItemInput}
                    onChange={(e) => setChangeItemInput(e.target.value)}
                    placeholder="e.g. Rebar size increased to #10 at slab beam connection"
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddChange}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                  >
                    Add Line
                  </button>
                </div>

                {changesList.length > 0 && (
                  <ul className="bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-xs space-y-1 text-slate-300">
                    {changesList.map((item, idx) => (
                      <li key={idx} className="flex items-center justify-between">
                        <span>• {item}</span>
                        <button
                          type="button"
                          onClick={() => setChangesList(changesList.filter((_, i) => i !== idx))}
                          className="text-red-400 hover:text-red-300 text-[10px] ml-2"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Upload File Simulator Zone */}
              <div className="border-2 border-dashed border-slate-800 hover:border-amber-500/50 rounded-xl p-6 text-center bg-slate-950/40 transition-colors">
                <UploadCloud className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-200">
                  Select CAD / PDF File to Upload (Simulated)
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Supported formats: PDF, DWG, RVT, IFC, DOCX (Max 250MB)
                </p>
              </div>

              <div className="pt-3 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className="px-4 py-2 rounded-lg text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2 px-5 rounded-lg shadow-lg shadow-amber-500/20 transition-colors cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>Publish v{newVersionInput || suggestNextVersion()} & Re-Issue QR</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>BuildDoc ISO 19650 Repository</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-lg transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
