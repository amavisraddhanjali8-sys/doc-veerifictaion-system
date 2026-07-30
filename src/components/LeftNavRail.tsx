import React from 'react';
import { 
  Building2, 
  FileText, 
  QrCode, 
  GitCompare, 
  CheckCircle2, 
  BarChart3, 
  ShieldCheck, 
  Settings, 
  Wifi, 
  WifiOff, 
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
  UserCheck,
  FilePlus,
  LayoutGrid
} from 'lucide-react';
import { UserRole } from '../types';

interface LeftNavRailProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  hasAlerts?: boolean;
}

export const LeftNavRail: React.FC<LeftNavRailProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  isOffline,
  setIsOffline,
  isSidebarOpen,
  toggleSidebar,
  hasAlerts = true,
}) => {
  const navItems = [
    { id: 'home', label: 'Project Details & Registry', icon: Building2 },
    { id: 'phases', label: 'Project Phase Pipeline', icon: LayoutGrid },
    { id: 'register', label: 'Document Register', icon: FileText },
    { id: 'creator', label: 'Create & Auto-Stamp', icon: FilePlus },
    { id: 'scanner', label: 'Field QR Scanner', icon: QrCode, badge: 'Scanner' },
    { id: 'compare', label: 'Drawing Compare', icon: GitCompare },
    { id: 'workflow', label: 'Approval Workflows', icon: CheckCircle2 },
    { id: 'solutions', label: 'Software ROI', icon: BarChart3 },
    { id: 'audit', label: 'Audit Logs', icon: ShieldCheck },
  ];

  const roles: UserRole[] = [
    'Doc Control Lead',
    'Field Inspector',
    'Site Superintendent',
    'Project Manager',
    'Subcontractor',
  ];

  return (
    <aside className="w-16 bg-slate-950 text-slate-400 flex flex-col justify-between items-center py-3 border-r border-slate-900 shrink-0 select-none z-30">
      {/* Top Brand Logo & Toggle */}
      <div className="flex flex-col items-center space-y-4">
        {/* Diamond Brand Icon */}
        <button 
          onClick={() => setActiveTab('home')} 
          className="w-10 h-10 bg-[#5A81FA] rounded-xl flex items-center justify-center text-white shadow-md hover:bg-blue-500 transition-colors cursor-pointer group"
          title="VerifyDoc ISO 19650 Platform"
        >
          <div className="w-5 h-5 border-2 border-white transform rotate-45 group-hover:scale-110 transition-transform"></div>
        </button>

        <button
          onClick={toggleSidebar}
          className="p-2 text-slate-500 hover:text-slate-200 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
          title={isSidebarOpen ? "Hide Context Drawer" : "Show Context Drawer"}
        >
          {isSidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
        </button>

        <div className="w-8 h-px bg-slate-800 my-1" />

        {/* Main Navigation Rail Icons */}
        <nav className="flex flex-col space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <div key={item.id} className="relative group flex items-center justify-center">
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`p-3 rounded-xl transition-all cursor-pointer relative ${
                    isActive
                      ? 'bg-[#5A81FA] text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />

                  {/* Red Alert Dot for Scanner or Superseded Alert */}
                  {item.id === 'scanner' && hasAlerts && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-slate-950 animate-pulse" />
                  )}
                </button>

                {/* Tooltip on Hover */}
                <div className="absolute left-16 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg shadow-xl border border-slate-800 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                  {item.label}
                </div>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions: Sync, Role, Settings */}
      <div className="flex flex-col items-center space-y-3">
        {/* Offline Status Toggle */}
        <button
          onClick={() => setIsOffline(!isOffline)}
          className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
            isOffline
              ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
          }`}
          title={isOffline ? "Offline Mode (Cached)" : "Online Mode (Live Repo)"}
        >
          {isOffline ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
        </button>

        {/* Role Quick Selector */}
        <div className="relative group">
          <button className="p-2.5 text-slate-400 hover:text-slate-100 hover:bg-slate-900 rounded-xl transition-colors cursor-pointer">
            <UserCheck className="w-4 h-4" />
          </button>
          <div className="absolute left-16 bottom-0 bg-slate-900 text-slate-200 text-xs rounded-xl p-2 shadow-2xl border border-slate-800 w-48 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block px-2">Switch Active Persona</span>
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setUserRole(role)}
                className={`w-full text-left px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                  userRole === role ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={() => setActiveTab('solutions')}
          className="p-2.5 text-slate-500 hover:text-slate-200 hover:bg-slate-900 rounded-xl transition-colors cursor-pointer"
          title="System Settings & Directory"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};
