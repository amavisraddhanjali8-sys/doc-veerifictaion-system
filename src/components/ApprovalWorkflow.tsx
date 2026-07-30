import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ArrowRight, 
  UserCheck, 
  FileText, 
  QrCode, 
  ShieldCheck, 
  Stamp, 
  Send,
  MessageSquare,
  ThumbsUp,
  RotateCcw
} from 'lucide-react';
import { ConstructionDocument, DocumentStatus, UserRole } from '../types';

interface ApprovalWorkflowProps {
  documents: ConstructionDocument[];
  onUpdateReviewStage: (docId: string, newStage: ConstructionDocument['reviewStage'], newStatus: DocumentStatus) => void;
  userRole: UserRole;
  onOpenDocument: (doc: ConstructionDocument) => void;
}

export const ApprovalWorkflow: React.FC<ApprovalWorkflowProps> = ({
  documents,
  onUpdateReviewStage,
  userRole,
  onOpenDocument,
}) => {
  const stages: ConstructionDocument['reviewStage'][] = [
    'Internal Draft',
    'Consultant Review',
    'GC Approval',
    'Issued for Construction'
  ];

  const [selectedDocForStamp, setSelectedDocForStamp] = useState<ConstructionDocument | null>(null);
  const [stampType, setStampType] = useState<'APPROVED' | 'APPROVED_AS_NOTED' | 'REJECTED'>('APPROVED');
  const [stampComments, setStampComments] = useState<string>('Reviewed and cleared for site issuance per project specs.');

  const handleApproveStage = (doc: ConstructionDocument) => {
    setSelectedDocForStamp(doc);
  };

  const handleConfirmStamp = () => {
    if (!selectedDocForStamp) return;

    let nextStage: ConstructionDocument['reviewStage'] = 'Issued for Construction';
    let nextStatus: DocumentStatus = 'approved';

    if (selectedDocForStamp.reviewStage === 'Internal Draft') {
      nextStage = 'Consultant Review';
      nextStatus = 'under_review';
    } else if (selectedDocForStamp.reviewStage === 'Consultant Review') {
      nextStage = 'GC Approval';
      nextStatus = 'under_review';
    } else if (selectedDocForStamp.reviewStage === 'GC Approval') {
      nextStage = 'Issued for Construction';
      nextStatus = 'approved';
    }

    if (stampType === 'REJECTED') {
      nextStage = 'Internal Draft';
      nextStatus = 'under_review';
    }

    onUpdateReviewStage(selectedDocForStamp.id, nextStage, nextStatus);
    setSelectedDocForStamp(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              ISO 19650 WORKFLOW PIPELINE
            </span>
            <span className="text-xs text-slate-500">Role: <strong className="text-slate-800">{userRole}</strong></span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 mt-2">
            Automated Document & Submittal Approval Workflows
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 max-w-xl">
            Documents progress from Draft to Consultant Review and GC Approval. Once approved for construction, an immutable QR code is automatically generated and published.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
          <Stamp className="w-5 h-5 text-blue-600" />
          <span className="text-slate-700 font-medium">
            Digital Stamping Engine Active
          </span>
        </div>
      </div>

      {/* Kanban Stages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stages.map((stageName, idx) => {
          const stageDocs = documents.filter((d) => (d.reviewStage || 'Issued for Construction') === stageName);

          return (
            <div key={stageName} className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between space-y-4 shadow-xs">
              {/* Stage Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 bg-blue-50 text-blue-600 font-mono text-xs font-bold rounded flex items-center justify-center border border-blue-200">
                    {idx + 1}
                  </span>
                  <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider">{stageName}</h3>
                </div>
                <span className="bg-slate-100 text-slate-700 font-mono text-xs font-bold px-2 py-0.5 rounded border border-slate-200">
                  {stageDocs.length}
                </span>
              </div>

              {/* Document Cards in Stage */}
              <div className="space-y-3 flex-1 min-h-[320px]">
                {stageDocs.length === 0 ? (
                  <div className="h-full border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center text-slate-400 text-xs">
                    <span>No documents currently in {stageName} stage.</span>
                  </div>
                ) : (
                  stageDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className="bg-slate-50 border border-slate-200 hover:border-blue-300 p-4 rounded-xl space-y-3 group transition-all"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-blue-600">{doc.id}</span>
                        <span className="font-mono text-slate-500 font-bold">v{doc.currentVersion}</span>
                      </div>

                      <h4
                        onClick={() => onOpenDocument(doc)}
                        className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 cursor-pointer"
                      >
                        {doc.title}
                      </h4>

                      <div className="text-[11px] text-slate-500 flex items-center justify-between">
                        <span>{doc.discipline}</span>
                        <span className="text-slate-400">{new Date(doc.updatedAt).toLocaleDateString()}</span>
                      </div>

                      {/* Advance Stage Control */}
                      <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
                        <button
                          onClick={() => onOpenDocument(doc)}
                          className="text-[10px] text-slate-500 hover:text-slate-800 font-medium cursor-pointer"
                        >
                          View Details
                        </button>

                        {stageName !== 'Issued for Construction' ? (
                          <button
                            onClick={() => handleApproveStage(doc)}
                            className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[11px] py-1 px-2.5 rounded transition-colors cursor-pointer shadow-2xs"
                          >
                            <Stamp className="w-3 h-3" />
                            <span>Stamp & Advance</span>
                          </button>
                        ) : (
                          <span className="flex items-center space-x-1 text-emerald-700 font-bold text-[10px] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>QR Code Issued</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Digital Stamp Modal */}
      {selectedDocForStamp && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full text-slate-800 shadow-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Stamp className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-base text-slate-900">Apply Official Review Stamp</h3>
              </div>
              <button onClick={() => setSelectedDocForStamp(null)} className="text-slate-400 hover:text-slate-800">✕</button>
            </div>

            <div>
              <p className="text-xs text-slate-500">Document under review:</p>
              <p className="font-bold text-sm text-blue-600 font-mono mt-0.5">{selectedDocForStamp.id} - v{selectedDocForStamp.currentVersion}</p>
              <p className="font-bold text-slate-900 text-xs mt-0.5">{selectedDocForStamp.title}</p>
            </div>

            {/* Stamp Decision Radio Group */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Select Stamp Verdict *</label>
              
              <button
                type="button"
                onClick={() => setStampType('APPROVED')}
                className={`w-full p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                  stampType === 'APPROVED'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <span className="font-extrabold text-xs">APPROVED FOR CONSTRUCTION (ISSUE QR)</span>
                <ThumbsUp className="w-4 h-4 text-emerald-600" />
              </button>

              <button
                type="button"
                onClick={() => setStampType('APPROVED_AS_NOTED')}
                className={`w-full p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                  stampType === 'APPROVED_AS_NOTED'
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <span className="font-extrabold text-xs">APPROVED AS NOTED (REVISED RELEASE)</span>
                <Clock className="w-4 h-4 text-amber-600" />
              </button>

              <button
                type="button"
                onClick={() => setStampType('REJECTED')}
                className={`w-full p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                  stampType === 'REJECTED'
                    ? 'bg-rose-50 border-rose-300 text-rose-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <span className="font-extrabold text-xs">REJECT & RESUBMIT (RETURN TO DRAFT)</span>
                <AlertTriangle className="w-4 h-4 text-rose-600" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Review Comments & Conditions *</label>
              <textarea
                value={stampComments}
                onChange={(e) => setStampComments(e.target.value)}
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="pt-3 flex items-center justify-end space-x-3 border-t border-slate-100">
              <button
                onClick={() => setSelectedDocForStamp(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmStamp}
                className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
              >
                Confirm Sign-Off & Advance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
