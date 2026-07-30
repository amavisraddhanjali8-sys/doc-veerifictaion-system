import React from 'react';
import { 
  Building2, 
  FileText, 
  QrCode, 
  GitCompare, 
  CheckCircle2, 
  BarChart3, 
  ShieldCheck, 
  Wifi, 
  WifiOff, 
  UserCheck, 
  Layers
} from 'lucide-react';
import { UserRole } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  totalDocsCount: number;
  openScanner: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  isOffline,
  setIsOffline,
  totalDocsCount,
  openScanner,
}) => {
  const roles: UserRole[] = [
    'Doc Control Lead',
    'Field Inspector',
    'Site Superintendent',
    'Project Manager',
    'Subcontractor'
  ];

  const tabs = [
    { id: 'register', label: 'Document Register', icon: FileText, count: totalDocsCount },
    { id: 'scanner', label: 'Field QR Scanner', icon: QrCode, badge: 'Mobile' },
    { id: 'compare', label: 'Drawing Compare', icon: GitCompare },
    { id: 'workflow', label: 'Approval Workflows', icon: CheckCircle2 },
    { id: 'solutions', label: 'Software & ROI Calc', icon: BarChart3 },
    { id: 'audit', label: 'Audit Logs', icon: ShieldCheck },
  ];

  return (
    <header className="bg-white border-b border-slate-200 text-slate-800 sticky top-0 z-40 shadow-xs">
      {/* Top Banner / Context Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-slate-100 bg-slate-50/80">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-blue-50 border border-blue-200/80 text-blue-700 px-2.5 py-1 rounded-md font-medium">
            <Building2 className="w-3.5 h-3.5 text-blue-600" />
            <span>PROJECT: <strong>Amithi Tower High-Rise (42 Floors)</strong></span>
          </div>
          <span className="hidden md:inline text-slate-300">|</span>
          <div className="hidden md:flex items-center space-x-1.5 text-slate-500">
            <Layers className="w-3.5 h-3.5 text-slate-400" />
            <span>Central Repo: <strong>BuildDoc Cloud Engine v3.4</strong></span>
          </div>
        </div>

        {/* Right side controls: Role & Offline mode toggle */}
        <div className="flex items-center space-x-3">
          {/* Persona switcher */}
          <div className="flex items-center space-x-1.5 bg-white px-2.5 py-1 rounded-md border border-slate-200 shadow-2xs">
            <UserCheck className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-500 hidden sm:inline">Role:</span>
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as UserRole)}
              className="bg-transparent text-slate-800 text-xs font-semibold focus:outline-none cursor-pointer"
            >
              {roles.map((r) => (
                <option key={r} value={r} className="bg-white text-slate-800">
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Offline Sync Switcher */}
          <button
            onClick={() => setIsOffline(!isOffline)}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              isOffline
                ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
            }`}
            title="Toggle simulated offline field cache mode"
          >
            {isOffline ? (
              <>
                <WifiOff className="w-3.5 h-3.5 text-rose-600" />
                <span>OFFLINE (Cached)</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                <span>ONLINE (Live Repo)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & Geometric Balance Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
              <div className="w-4.5 h-4.5 border-2 border-white transform rotate-45"></div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-black text-lg text-slate-900 tracking-tight">
                  VERIFY<span className="text-blue-600">DOC</span>
                </span>
                <span className="bg-slate-100 text-slate-600 text-[10px] font-mono font-semibold px-2 py-0.5 rounded border border-slate-200">
                  ISO 19650
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Construction Document Control & QR Verification</p>
            </div>
          </div>

          {/* Quick Scanner Launcher Button for Desktop Header */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={openScanner}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg shadow-sm transition-all cursor-pointer"
            >
              <QrCode className="w-4 h-4 stroke-[2.5]" />
              <span>Launch Field QR Scanner</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 overflow-x-auto pb-2.5 pt-1 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
                {tab.badge && (
                  <span className="ml-1 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
