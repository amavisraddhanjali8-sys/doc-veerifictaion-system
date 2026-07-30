import React, { useState, useRef, useEffect } from 'react';
import { 
  QrCode, 
  Camera, 
  CheckCircle2, 
  AlertOctagon, 
  Clock, 
  HelpCircle, 
  Wifi, 
  WifiOff, 
  Download, 
  ExternalLink, 
  RotateCcw, 
  ShieldAlert, 
  Smartphone, 
  Sparkles, 
  MapPin, 
  User, 
  Layers, 
  ArrowRight,
  FileCheck,
  Zap,
  Info
} from 'lucide-react';
import { ConstructionDocument, ScanResult, UserRole } from '../types';
import { parseQRText, verifyScanPayload, generateDocumentQRCode } from '../utils/qrUtils';

interface MobileScannerProps {
  documents: ConstructionDocument[];
  userRole: UserRole;
  isOffline: boolean;
  onRecordScanResult: (result: ScanResult) => void;
  onSelectDocument: (doc: ConstructionDocument) => void;
}

export const MobileScanner: React.FC<MobileScannerProps> = ({
  documents,
  userRole,
  isOffline,
  onRecordScanResult,
  onSelectDocument,
}) => {
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'quick_test' | 'camera' | 'manual'>('quick_test');
  const [manualInput, setManualInput] = useState<string>('');
  const [locationInput, setLocationInput] = useState<string>('Level 14 - Grid Line B-12');
  const [liveStream, setLiveStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Pre-configured Test Quick Tap Buttons
  const sampleScans = [
    {
      label: 'Scan CURRENT Drawing (DRG-1001-A v2.3)',
      type: 'current',
      docId: 'DRG-1001-A',
      version: '2.3',
      badge: '✅ CURRENT',
      badgeBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    },
    {
      label: 'Scan OBSOLETE Drawing (DRG-1001-A v2.2)',
      type: 'superseded',
      docId: 'DRG-1001-A',
      version: '2.2',
      badge: '❌ SUPERSEDED ALERT',
      badgeBg: 'bg-red-500/20 text-red-400 border-red-500/30'
    },
    {
      label: 'Scan UNDER REVIEW Spec (SPEC-802-A v3.1)',
      type: 'review',
      docId: 'SPEC-802-A',
      version: '3.1',
      badge: '🟡 UNDER REVIEW',
      badgeBg: 'bg-amber-500/20 text-amber-400 border-amber-500/30'
    },
    {
      label: 'Scan Unknown / Forged Code',
      type: 'not_found',
      docId: 'DRG-9999-X',
      version: '9.9',
      badge: '⚠️ UNRECOGNIZED',
      badgeBg: 'bg-orange-500/20 text-orange-400 border-orange-500/30'
    }
  ];

  // Camera stream management
  const startCamera = async () => {
    setActiveTab('camera');
    setIsScanning(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      setLiveStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Camera access error or restricted in preview iframe:', err);
    }
  };

  const stopCamera = () => {
    if (liveStream) {
      liveStream.getTracks().forEach(track => track.stop());
      setLiveStream(null);
    }
    setIsScanning(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const handleSimulateScan = (docId: string, version: string) => {
    setIsScanning(true);
    setTimeout(() => {
      const matchDoc = documents.find(d => d.id === docId);
      const matchVer = matchDoc?.versions.find(v => v.version === version);

      const payload = matchVer
        ? matchVer.qrPayload
        : {
            docId,
            version,
            timestamp: new Date().toISOString(),
            hash: 'simulated-hash-99',
            status: 'approved' as const,
            project: 'Amithi Tower Project',
            discipline: 'Structural' as const,
          };

      const result = verifyScanPayload(
        payload,
        JSON.stringify(payload),
        documents,
        'Site Superintendent',
        userRole,
        locationInput
      );

      setScanResult(result);
      onRecordScanResult(result);
      setIsScanning(false);
    }, 400);
  };

  const handleManualScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualInput.trim()) return;

    setIsScanning(true);
    setTimeout(() => {
      const parsed = parseQRText(manualInput);
      const result = verifyScanPayload(
        parsed,
        manualInput,
        documents,
        'Field Inspector',
        userRole,
        locationInput
      );
      setScanResult(result);
      onRecordScanResult(result);
      setIsScanning(false);
    }, 300);
  };

  const handleResetScan = () => {
    setScanResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Banner introducing Field Verification */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="bg-blue-50 text-blue-700 text-xs font-mono font-bold px-2.5 py-1 rounded border border-blue-200">
              FIELD VERIFICATION APP
            </span>
            {isOffline ? (
              <span className="flex items-center space-x-1 text-xs text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 font-bold">
                <WifiOff className="w-3 h-3" />
                <span>OFFLINE CACHE ACTIVE</span>
              </span>
            ) : (
              <span className="flex items-center space-x-1 text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                <Wifi className="w-3 h-3" />
                <span>LIVE CENTRAL SYNC</span>
              </span>
            )}
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 mt-2">
            Mobile Field Document & Drawing Verification
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Scan physical drawing stickers or printed submittal headers to verify current approved version instantly on construction site before pouring concrete or installing HVAC.
          </p>
        </div>

        {/* Location input selector */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1 text-xs min-w-[220px]">
          <span className="text-slate-600 font-semibold flex items-center space-x-1">
            <MapPin className="w-3.5 h-3.5 text-blue-600" />
            <span>Current Scan Location:</span>
          </span>
          <input
            type="text"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            className="w-full bg-white border border-slate-200 text-slate-800 rounded p-1.5 text-xs font-mono focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Main Interactive Smartphone Shell Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Mobile Phone Device Frame */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-sm bg-slate-900 border-4 border-slate-800 rounded-[36px] shadow-xl p-4 overflow-hidden relative font-sans text-slate-100 min-h-[600px] flex flex-col justify-between">
            
            {/* Phone Top Speaker & Camera Notch */}
            <div className="flex justify-center mb-3">
              <div className="w-28 h-4 bg-slate-800 rounded-full flex items-center justify-center space-x-2">
                <div className="w-2.5 h-2.5 bg-slate-950 rounded-full" />
                <div className="w-8 h-1 bg-slate-900 rounded-full" />
              </div>
            </div>

            {/* Phone Status Header */}
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono px-2 mb-3 border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-200">BUILDDOC MOBILE v3.4</span>
              <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              <span className="text-blue-400 font-bold">100% ⚡</span>
            </div>

            {/* Phone Body Area */}
            <div className="flex-1 flex flex-col justify-center space-y-4 my-2">
              {scanResult ? (
                /* RESULT DISPLAY SCREEN */
                <div className="space-y-4 animate-fadeIn">
                  {scanResult.statusResult === 'CURRENT' && (
                    <div className="bg-emerald-950/80 border-2 border-emerald-500 rounded-2xl p-5 text-center space-y-3 shadow-2xl shadow-emerald-500/20">
                      <div className="w-16 h-16 bg-emerald-500 text-slate-950 rounded-full flex items-center justify-center mx-auto shadow-lg">
                        <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                      </div>
                      <div>
                        <span className="bg-emerald-500/30 text-emerald-300 font-extrabold text-[10px] tracking-widest uppercase px-2.5 py-1 rounded border border-emerald-400">
                          VERIFIED CURRENT ✓
                        </span>
                        <h3 className="text-lg font-black text-white mt-2 leading-tight">
                          This is the CURRENT Approved Version!
                        </h3>
                        <p className="text-xs text-emerald-200/90 mt-1">
                          Safe for construction, fabrication, & field installation.
                        </p>
                      </div>

                      <div className="bg-slate-900/90 p-3 rounded-xl text-left text-xs space-y-1 font-mono border border-emerald-500/30 text-slate-200">
                        <div>
                          <span className="text-slate-400">Doc ID:</span>{' '}
                          <strong className="text-blue-400">{scanResult.matchedDocument?.id}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400">Version:</span>{' '}
                          <strong className="text-emerald-400">v{scanResult.matchedVersion?.version} (Current)</strong>
                        </div>
                        <div>
                          <span className="text-slate-400">Title:</span>{' '}
                          <span className="font-sans text-white text-[11px] font-bold block">{scanResult.matchedDocument?.title}</span>
                        </div>
                        <div>
                          <span className="text-slate-400">Discipline:</span>{' '}
                          <span>{scanResult.matchedDocument?.discipline}</span>
                        </div>
                      </div>

                      {scanResult.matchedDocument && (
                        <button
                          onClick={() => onSelectDocument(scanResult.matchedDocument!)}
                          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                        >
                          <FileCheck className="w-4 h-4" />
                          <span>Open Full Drawing Details</span>
                        </button>
                      )}
                    </div>
                  )}

                  {scanResult.statusResult === 'SUPERSEDED' && (
                    <div className="bg-rose-950/90 border-2 border-rose-500 rounded-2xl p-5 text-center space-y-3 shadow-2xl shadow-rose-500/30 animate-pulse">
                      <div className="w-16 h-16 bg-rose-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                        <AlertOctagon className="w-10 h-10 stroke-[2.5]" />
                      </div>
                      <div>
                        <span className="bg-rose-500/40 text-rose-200 font-extrabold text-[10px] tracking-widest uppercase px-2.5 py-1 rounded border border-rose-400">
                          ⚠️ STOP WORK! SUPERSEDED
                        </span>
                        <h3 className="text-lg font-black text-white mt-2 leading-tight">
                          THIS DRAWING IS OBSOLETE!
                        </h3>
                        <p className="text-xs text-rose-200 mt-1">
                          Do NOT build from this document! A newer approved version exists.
                        </p>
                      </div>

                      <div className="bg-slate-900/90 p-3 rounded-xl text-left text-xs space-y-1 font-mono border border-rose-500/40 text-slate-200">
                        <div>
                          <span className="text-slate-400">Scanned Ver:</span>{' '}
                          <strong className="text-rose-400 line-through">v{scanResult.matchedVersion?.version || scanResult.scannedPayload?.version} (Obsolete)</strong>
                        </div>
                        <div>
                          <span className="text-slate-400">LATEST Approved:</span>{' '}
                          <strong className="text-emerald-400 text-sm">v{scanResult.latestVersionAvailable} (Current)</strong>
                        </div>
                        <div>
                          <span className="text-slate-400">Doc ID:</span>{' '}
                          <strong className="text-blue-400">{scanResult.matchedDocument?.id}</strong>
                        </div>
                      </div>

                      {scanResult.matchedDocument && (
                        <button
                          onClick={() => onSelectDocument(scanResult.matchedDocument!)}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-lg transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          <span>Switch to Latest Approved (v{scanResult.latestVersionAvailable})</span>
                        </button>
                      )}
                    </div>
                  )}

                  {scanResult.statusResult === 'UNDER_REVIEW' && (
                    <div className="bg-amber-950/80 border-2 border-amber-500 rounded-2xl p-5 text-center space-y-3 shadow-2xl">
                      <div className="w-16 h-16 bg-amber-500 text-slate-950 rounded-full flex items-center justify-center mx-auto">
                        <Clock className="w-10 h-10 stroke-[2.5]" />
                      </div>
                      <div>
                        <span className="bg-amber-500/30 text-amber-300 font-extrabold text-[10px] tracking-widest uppercase px-2.5 py-1 rounded border border-amber-400">
                          🟡 UNDER REVIEW
                        </span>
                        <h3 className="text-base font-black text-white mt-2">
                          Pending Consultant Sign-Off
                        </h3>
                        <p className="text-xs text-amber-200 mt-1">
                          Document is currently in review workflow. Not yet issued for construction.
                        </p>
                      </div>
                    </div>
                  )}

                  {scanResult.statusResult === 'NOT_FOUND' && (
                    <div className="bg-orange-950/80 border-2 border-orange-500 rounded-2xl p-5 text-center space-y-3 shadow-2xl">
                      <div className="w-16 h-16 bg-orange-500 text-slate-950 rounded-full flex items-center justify-center mx-auto">
                        <HelpCircle className="w-10 h-10 stroke-[2.5]" />
                      </div>
                      <div>
                        <span className="bg-orange-500/30 text-orange-300 font-extrabold text-[10px] tracking-widest uppercase px-2.5 py-1 rounded border border-orange-400">
                          ⚠️ UNRECOGNIZED QR CODE
                        </span>
                        <h3 className="text-base font-black text-white mt-2">
                          Document Not Found in Repository
                        </h3>
                        <p className="text-xs text-orange-200 mt-1">
                          This QR code does not match any registered ISO 19650 document or contains a forged hash.
                        </p>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleResetScan}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Scan Another Document</span>
                  </button>
                </div>
              ) : isScanning ? (
                /* CAMERA SCANNER SIMULATION */
                <div className="relative aspect-square bg-slate-900 rounded-2xl border-2 border-blue-500 overflow-hidden flex flex-col items-center justify-center p-4">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                  />
                  {/* Viewfinder Target Graphic */}
                  <div className="relative z-10 w-48 h-48 border-2 border-blue-400 rounded-2xl flex items-center justify-center animate-pulse">
                    <div className="w-full h-0.5 bg-blue-400 shadow-[0_0_15px_#2563eb] animate-bounce" />
                  </div>
                  <p className="relative z-10 text-[11px] font-bold text-blue-300 mt-4 bg-slate-950/80 px-3 py-1 rounded-full border border-blue-500/40">
                    Align QR code within box to verify...
                  </p>
                </div>
              ) : (
                /* STANDBY READY TO SCAN */
                <div className="text-center py-8 space-y-4">
                  <div className="w-20 h-20 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
                    <QrCode className="w-10 h-10 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">Ready to Scan Field Document</h3>
                    <p className="text-xs text-slate-400 mt-1 px-4">
                      Select a test QR code on the right or type a custom payload to trigger instant field verification.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Phone Bottom Home Bar */}
            <div className="flex justify-center pt-2">
              <div className="w-32 h-1 bg-slate-800 rounded-full" />
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Scan Controls & Test Scenarios */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Mode Switcher Tabs */}
          <div className="flex border border-slate-200 rounded-xl p-1 bg-slate-100 text-xs font-bold shadow-2xs">
            <button
              onClick={() => {
                stopCamera();
                setActiveTab('quick_test');
              }}
              className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5 cursor-pointer transition-colors ${
                activeTab === 'quick_test' ? 'bg-blue-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>1-Tap Test QR Scans</span>
            </button>

            <button
              onClick={startCamera}
              className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5 cursor-pointer transition-colors ${
                activeTab === 'camera' ? 'bg-blue-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Camera Stream</span>
            </button>

            <button
              onClick={() => {
                stopCamera();
                setActiveTab('manual');
              }}
              className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5 cursor-pointer transition-colors ${
                activeTab === 'manual' ? 'bg-blue-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Manual Payload</span>
            </button>
          </div>

          {activeTab === 'quick_test' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xs uppercase text-slate-500 tracking-wider">
                  Select a Simulated Field QR Code
                </h3>
                <span className="text-[11px] text-blue-600 font-semibold">1-Click Instant Verification</span>
              </div>

              <div className="space-y-2.5">
                {sampleScans.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSimulateScan(sample.docId, sample.version)}
                    className="w-full bg-slate-50 border border-slate-200 hover:border-blue-300 p-3.5 rounded-xl flex items-center justify-between text-left group transition-all cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs font-bold text-slate-800">
                          {sample.docId} (v{sample.version})
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                          sample.type === 'current'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : sample.type === 'superseded'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : sample.type === 'review'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-orange-50 text-orange-700 border-orange-200'
                        }`}>
                          {sample.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 group-hover:text-slate-800 transition-colors">
                        {sample.label}
                      </p>
                    </div>

                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'camera' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 text-center space-y-3 shadow-xs">
              <Camera className="w-8 h-8 text-blue-600 mx-auto" />
              <h3 className="font-bold text-sm text-slate-900">Live Field Camera Viewfinder</h3>
              <p className="text-xs text-slate-500">
                Point your device camera at a printed QR title block or open sticker image. You can also tap the 1-Tap Test buttons above.
              </p>
            </div>
          )}

          {activeTab === 'manual' && (
            <form onSubmit={handleManualScanSubmit} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
              <h3 className="font-bold text-xs uppercase text-slate-500 tracking-wider">
                Paste Raw QR JSON Payload or ID
              </h3>
              <textarea
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                rows={4}
                placeholder='e.g. {"docId":"DRG-1001-A","version":"2.3","project":"Amithi Tower Project"}'
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 font-mono focus:border-blue-500 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 rounded-lg transition-colors cursor-pointer shadow-sm"
              >
                Verify Payload Status
              </button>
            </form>
          )}

          {/* Verification Architecture Logic Summary */}
          <div className="bg-white border border-slate-200 p-4 rounded-2xl space-y-2 text-xs text-slate-600 shadow-xs">
            <div className="flex items-center space-x-2 text-slate-900 font-bold">
              <Info className="w-4 h-4 text-blue-600" />
              <span>How ISO 19650 QR Verification Works:</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-500 text-[11px] leading-relaxed">
              <li>Each drawing/document revision receives a unique QR code upon approval.</li>
              <li>When a new version is published (e.g. v2.3), older versions (v2.2) are marked <strong>superseded</strong> in the database.</li>
              <li>Scanning an old paper drawing immediately queries the central repository and triggers a red <strong>SUPERSEDED ALERT</strong>.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
