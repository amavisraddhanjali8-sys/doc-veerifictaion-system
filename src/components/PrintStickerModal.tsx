import React, { useEffect, useState } from 'react';
import { X, Printer, Download, QrCode, ShieldCheck, AlertTriangle } from 'lucide-react';
import { ConstructionDocument, DocumentVersion } from '../types';
import { generateDocumentQRCode } from '../utils/qrUtils';

interface PrintStickerModalProps {
  document: ConstructionDocument | null;
  version?: DocumentVersion;
  onClose: () => void;
}

export const PrintStickerModal: React.FC<PrintStickerModalProps> = ({
  document,
  version,
  onClose,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const activeVer = version || (document ? document.versions.find(v => v.version === document.currentVersion) || document.versions[0] : null);

  useEffect(() => {
    if (document && activeVer) {
      setLoading(true);
      generateDocumentQRCode(activeVer.qrPayload).then((url) => {
        setQrDataUrl(url);
        setLoading(false);
      });
    }
  }, [document, activeVer]);

  if (!document || !activeVer) return null;

  const handlePrint = () => {
    window.print();
  };

  const isCurrent = document.status === 'approved' && activeVer.version === document.currentVersion;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full text-slate-100 shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <QrCode className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-base text-white">Official QR Title Block Verification Sticker</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Sticker Container */}
        <div className="p-6 bg-slate-950 flex flex-col items-center">
          <div
            id="printable-sticker"
            className="bg-white text-slate-900 p-6 rounded-xl border-4 border-slate-900 shadow-2xl w-full max-w-md font-sans print:shadow-none print:border-black"
          >
            {/* Sticker Top Header */}
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <div className="bg-amber-500 text-slate-950 font-black px-2 py-1 text-xs rounded tracking-wider">
                  BUILDDOC VERIFIED
                </div>
                <span className="text-[11px] font-mono text-slate-600 font-bold">ISO 19650</span>
              </div>
              <div className={`px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider ${
                isCurrent ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-red-100 text-red-800 border border-red-300'
              }`}>
                {isCurrent ? '✓ APPROVED CURRENT' : '⚠️ SUPERSEDED'}
              </div>
            </div>

            {/* Document Details Grid */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="col-span-2">
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Document Title</p>
                <p className="font-black text-sm text-slate-900 leading-tight line-clamp-2">{document.title}</p>
                <p className="text-xs font-mono font-bold text-amber-800 mt-1">{document.id} {document.sheetNumber ? `(${document.sheetNumber})` : ''}</p>
              </div>

              {/* QR Code Container */}
              <div className="col-span-1 flex flex-col items-center justify-center bg-slate-50 p-2 border border-slate-200 rounded-lg">
                {loading ? (
                  <div className="w-24 h-24 flex items-center justify-center text-xs text-slate-400">Loading QR...</div>
                ) : (
                  <img src={qrDataUrl} alt="Document QR Code" className="w-24 h-24 object-contain" />
                )}
                <span className="text-[9px] font-mono font-bold text-slate-500 mt-1">SCAN TO VERIFY</span>
              </div>
            </div>

            {/* Revision & Metadata Table */}
            <div className="bg-slate-100 border border-slate-300 rounded-lg p-2.5 mb-4 text-xs font-mono grid grid-cols-2 gap-2 text-slate-800">
              <div>
                <span className="text-[10px] text-slate-500 block">Revision / Ver:</span>
                <span className="font-extrabold text-amber-900 text-sm">v{activeVer.version}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Discipline:</span>
                <span className="font-bold">{document.discipline}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Issued Date:</span>
                <span className="font-medium">{new Date(activeVer.uploadedAt).toLocaleDateString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Approved By:</span>
                <span className="font-medium">{activeVer.approvedBy || 'Project Control'}</span>
              </div>
            </div>

            {/* Security Hash & Instruction Footer */}
            <div className="border-t border-slate-300 pt-3">
              <div className="flex items-start space-x-2 text-[10px] text-slate-600">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Field Mandatory Verification Rule:</p>
                  <p className="leading-tight text-slate-600">
                    Scan QR code with smartphone before executing work. If status returns RED / SUPERSEDED, stop work immediately.
                  </p>
                </div>
              </div>
              <div className="mt-2 text-[8px] font-mono text-slate-400 truncate">
                Hash: {activeVer.hash} | Project: {document.project}
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <p className="text-xs text-slate-400 hidden sm:block">
            Stick to sheet headers, site plan tables, submittal binders, or hardhats.
          </p>
          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Sticker (PDF/Paper)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
