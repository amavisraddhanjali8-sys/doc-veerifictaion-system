import React, { useState } from 'react';
import { 
  GitCompare, 
  Layers, 
  Eye, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronRight, 
  Maximize2,
  Minimize2,
  RefreshCw,
  Info
} from 'lucide-react';
import { ConstructionDocument } from '../types';

interface DrawingCompareProps {
  document: ConstructionDocument | null;
  documents: ConstructionDocument[];
  onSelectDocToCompare: (doc: ConstructionDocument) => void;
}

export const DrawingCompare: React.FC<DrawingCompareProps> = ({
  document,
  documents,
  onSelectDocToCompare,
}) => {
  const activeDoc = document || documents[0];

  const [versionA, setVersionA] = useState<string>(
    activeDoc?.versions.length > 1 ? activeDoc.versions[1].version : activeDoc?.versions[0]?.version || '1.0'
  );
  const [versionB, setVersionB] = useState<string>(activeDoc?.currentVersion || '2.3');
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [compareMode, setCompareMode] = useState<'side_by_side' | 'slider' | 'diff_highlight'>('side_by_side');

  if (!activeDoc) return null;

  const verAObj = activeDoc.versions.find((v) => v.version === versionA) || activeDoc.versions[0];
  const verBObj = activeDoc.versions.find((v) => v.version === versionB) || activeDoc.versions[0];

  return (
    <div className="space-y-6">
      {/* Top Controls & Document Switcher */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
              REVISION DELTA ENGINE
            </span>
            <span className="text-xs text-slate-400 font-mono">{activeDoc.id}</span>
          </div>
          <h2 className="text-xl font-black text-white mt-1">{activeDoc.title}</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Discipline: {activeDoc.discipline} • Sheet: {activeDoc.sheetNumber || 'N/A'} • Project: {activeDoc.project}
          </p>
        </div>

        {/* Document Selector & View Mode Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Select different drawing */}
          <select
            value={activeDoc.id}
            onChange={(e) => {
              const target = documents.find((d) => d.id === e.target.value);
              if (target) onSelectDocToCompare(target);
            }}
            className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold rounded-lg px-3 py-2 focus:border-amber-400 focus:outline-none cursor-pointer"
          >
            {documents.map((d) => (
              <option key={d.id} value={d.id}>
                {d.id} - {d.title.substring(0, 32)}...
              </option>
            ))}
          </select>

          {/* Mode switch */}
          <div className="flex bg-slate-950 border border-slate-800 p-1 rounded-lg text-xs font-bold">
            <button
              onClick={() => setCompareMode('side_by_side')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                compareMode === 'side_by_side' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Side-by-Side
            </button>
            <button
              onClick={() => setCompareMode('slider')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                compareMode === 'slider' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Overlay Slider
            </button>
          </div>
        </div>
      </div>

      {/* Version Selection Header Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Version A Card */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Previous Revision (Base)</span>
            <div className="flex items-center space-x-2 mt-1">
              <span className="font-mono text-base font-black text-amber-400">Version v{versionA}</span>
              <span className="bg-red-500/20 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded border border-red-500/30">
                SUPERSEDED
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Uploaded by {verAObj.uploadedBy} on {new Date(verAObj.uploadedAt).toLocaleDateString()}</p>
          </div>

          <select
            value={versionA}
            onChange={(e) => setVersionA(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-amber-400 font-mono text-xs font-bold rounded-lg px-2.5 py-1.5 focus:outline-none cursor-pointer"
          >
            {activeDoc.versions.map((v) => (
              <option key={v.version} value={v.version}>
                v{v.version} ({new Date(v.uploadedAt).toLocaleDateString()})
              </option>
            ))}
          </select>
        </div>

        {/* Version B Card */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Target Revision (New)</span>
            <div className="flex items-center space-x-2 mt-1">
              <span className="font-mono text-base font-black text-emerald-400">Version v{versionB}</span>
              {verBObj.version === activeDoc.currentVersion && (
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                  ✓ CURRENT APPROVED
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-1">Uploaded by {verBObj.uploadedBy} on {new Date(verBObj.uploadedAt).toLocaleDateString()}</p>
          </div>

          <select
            value={versionB}
            onChange={(e) => setVersionB(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs font-bold rounded-lg px-2.5 py-1.5 focus:outline-none cursor-pointer"
          >
            {activeDoc.versions.map((v) => (
              <option key={v.version} value={v.version}>
                v{v.version} ({new Date(v.uploadedAt).toLocaleDateString()})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual Canvas Drawing Sheet Viewer */}
      {compareMode === 'side_by_side' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Drawing Sheet A View */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 relative overflow-hidden group">
            <div className="flex items-center justify-between text-xs font-mono border-b border-slate-800 pb-2">
              <span className="font-bold text-red-400">Obsolete Drawing Sheet (v{versionA})</span>
              <span className="text-slate-500">{activeDoc.sheetNumber}</span>
            </div>

            {/* Blueprint CAD Canvas Simulation */}
            <div className="bg-[#0b192e] border border-blue-900/60 rounded-xl h-80 relative flex items-center justify-center p-4 overflow-hidden font-mono text-xs text-blue-200">
              {/* CAD Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e3a8a_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />

              {/* Blueprint Content Drawing Vectors */}
              <div className="relative z-10 w-full h-full flex flex-col justify-between border-2 border-blue-400/40 p-4 rounded">
                <div className="flex justify-between items-start text-[10px] text-blue-300">
                  <span>GRID LINE B-1 to B-12</span>
                  <span className="font-bold border border-red-500/50 text-red-300 bg-red-950/60 px-1.5 py-0.5 rounded">
                    SUPERSEDED QR v{versionA}
                  </span>
                </div>

                {/* Simulated Structural Layout Elements */}
                <div className="my-auto space-y-3">
                  <div className="border-2 border-blue-300/80 p-3 rounded flex items-center justify-between text-center bg-blue-950/40">
                    <div>
                      <p className="text-[10px] text-blue-400">Shear Wall W1 Thickness</p>
                      <p className="font-bold text-red-400 line-through">400 mm</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-blue-400">PT Tendon Profile Offset</p>
                      <p className="font-bold text-slate-300">Baseline 0mm</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-blue-400">Top Rebar Mesh</p>
                      <p className="font-bold text-slate-300">T20 @ 200mm</p>
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-slate-400 flex justify-between border-t border-blue-900/80 pt-2">
                  <span>SCALE: 1:100 @ A1</span>
                  <span>BUILDDOC CENTRAL ID: {activeDoc.id}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400 italic">
              "{verAObj.notes}"
            </p>
          </div>

          {/* Drawing Sheet B View (Current) */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 relative overflow-hidden group">
            <div className="flex items-center justify-between text-xs font-mono border-b border-slate-800 pb-2">
              <span className="font-bold text-emerald-400">Revised Approved Sheet (v{versionB})</span>
              <span className="text-slate-500">{activeDoc.sheetNumber}</span>
            </div>

            {/* Blueprint CAD Canvas Simulation with Revision Cloud */}
            <div className="bg-[#0b192e] border-2 border-amber-500/50 rounded-xl h-80 relative flex items-center justify-center p-4 overflow-hidden font-mono text-xs text-blue-200">
              {/* CAD Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e3a8a_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />

              {/* Revision Cloud Highlight Glow */}
              <div className="absolute top-12 right-6 w-48 h-28 border-2 border-dashed border-amber-400 bg-amber-500/10 rounded-[30px] flex items-center justify-center animate-pulse">
                <span className="bg-amber-500 text-slate-950 font-black text-[9px] px-2 py-0.5 rounded shadow">
                  REVISION CLOUD #2
                </span>
              </div>

              {/* Blueprint Content Drawing Vectors */}
              <div className="relative z-10 w-full h-full flex flex-col justify-between border-2 border-blue-400/40 p-4 rounded">
                <div className="flex justify-between items-start text-[10px] text-blue-300">
                  <span>GRID LINE B-1 to B-12</span>
                  <span className="font-bold border border-emerald-500/50 text-emerald-300 bg-emerald-950/60 px-1.5 py-0.5 rounded">
                    CURRENT QR v{versionB}
                  </span>
                </div>

                {/* Simulated Structural Layout Elements with Updated Values */}
                <div className="my-auto space-y-3">
                  <div className="border-2 border-amber-400 p-3 rounded flex items-center justify-between text-center bg-blue-950/80 shadow-lg">
                    <div>
                      <p className="text-[10px] text-amber-300 font-bold">Shear Wall W1 Thickness</p>
                      <p className="font-extrabold text-emerald-400 text-sm">450 mm (+50mm)</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-amber-300 font-bold">PT Tendon Profile</p>
                      <p className="font-extrabold text-emerald-400 text-sm">Shifted +150mm N</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-amber-300 font-bold">Top Rebar Mesh</p>
                      <p className="font-extrabold text-emerald-400 text-sm">T25 @ 150mm</p>
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-slate-400 flex justify-between border-t border-blue-900/80 pt-2">
                  <span>SCALE: 1:100 @ A1</span>
                  <span>BUILDDOC CENTRAL ID: {activeDoc.id}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 italic">
              "{verBObj.notes}"
            </p>
          </div>
        </div>
      ) : (
        /* Interactive Overlay Slider Mode */
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-red-400">Obsolete v{versionA}</span>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="w-1/2 accent-amber-500 cursor-pointer"
            />
            <span className="font-bold text-emerald-400">Revised v{versionB} ({sliderPos}%)</span>
          </div>

          <div className="relative h-96 bg-[#0b192e] rounded-xl overflow-hidden border-2 border-amber-500/50 flex items-center justify-center p-6 text-white font-mono">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e3a8a_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />

            <div className="relative z-10 text-center space-y-4 max-w-md">
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold">
                SLIDER OVERLAY MODE ({sliderPos}% Split)
              </span>
              <h3 className="text-lg font-bold">
                Overlaying v{versionA} against v{versionB}
              </h3>
              <p className="text-xs text-slate-300">
                Red highlighted lines indicate removed elements from v{versionA}. Green highlighted lines indicate newly added rebar and tendon profiles in v{versionB}.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Delta Changes Summary Breakdown */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xs uppercase text-slate-400 tracking-wider">
            Engineering Revision Delta Breakdown (v{versionA} ➔ v{versionB})
          </h3>
          <span className="text-xs text-amber-400 font-mono font-bold">
            {verBObj.changesSummary?.length || 1} Modification Callouts Detected
          </span>
        </div>

        <div className="space-y-2">
          {(verBObj.changesSummary || ['General plan layout updates and rebar detailing']).map((change, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex items-start space-x-3 text-xs">
              <div className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg shrink-0 mt-0.5">
                <GitCompare className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-white">{change}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Verified by Lead Engineer • Re-issued with updated QR barcode verification hash.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
