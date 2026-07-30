import React, { useState } from 'react';
import { 
  Search, 
  X, 
  Plus, 
  Printer, 
  Calendar, 
  HelpCircle, 
  ChevronDown, 
  Building2, 
  User, 
  QrCode,
  Filter,
  Check
} from 'lucide-react';
import { UserRole } from '../types';

interface TopWorkspaceHeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAddNewModal?: () => void;
  openScanner: () => void;
  userRole: UserRole;
  totalDocsCount: number;
}

export const TopWorkspaceHeader: React.FC<TopWorkspaceHeaderProps> = ({
  searchQuery,
  setSearchQuery,
  activeTab,
  setActiveTab,
  onOpenAddNewModal,
  openScanner,
  userRole,
  totalDocsCount,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shrink-0 shadow-2xs">
      {/* Top Utility Control Bar */}
      <div className="px-4 lg:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left Side: Global Search Box & Quick Action Buttons */}
        <div className="flex items-center space-x-3 flex-1 max-w-xl">
          {/* Integrated Search Bar with Clear Button */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search drawings, specs, codes, contractors..."
              className="w-full bg-slate-50 hover:bg-slate-100/80 focus:bg-white border border-slate-200 rounded-lg pl-9 pr-8 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Action Buttons Matching Reference Header */}
          <div className="hidden sm:flex items-center space-x-1.5 text-xs">
            {onOpenAddNewModal && (
              <button
                onClick={onOpenAddNewModal}
                className="flex items-center space-x-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#5A81FA]" />
                <span>Add</span>
              </button>
            )}

            <button
              onClick={() => window.print()}
              className="flex items-center space-x-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer"
              title="Print Current Ledger / Drawing Sticker"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Right Side: Support, Location Badge, Profile Badge */}
        <div className="flex items-center space-x-3 text-xs">
          {/* Quick Scanner Action */}
          <button
            onClick={openScanner}
            className="flex items-center space-x-1.5 bg-[#5A81FA] hover:bg-blue-600 text-white font-medium px-3.5 py-1.5 rounded-full shadow-2xs transition-all cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Field QR Scanner</span>
          </button>

          <a
            href="#support"
            onClick={(e) => {
              e.preventDefault();
              alert("VerifyDoc Support & Knowledge Base: ISO 19650 document control hotline active.");
            }}
            className="hidden lg:flex items-center space-x-1 text-slate-500 hover:text-slate-800 font-medium cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Support</span>
          </a>

          <span className="hidden lg:inline text-slate-200">|</span>

          {/* Location Code Badge */}
          <div className="flex items-center space-x-1 font-mono text-[11px] font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
            <Building2 className="w-3 h-3 text-[#5A81FA]" />
            <span>CVFD</span>
          </div>

          {/* User Profile Dropdown Badge */}
          <div className="flex items-center space-x-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1 rounded-full text-slate-800 font-medium cursor-pointer transition-colors">
            <div className="w-5 h-5 bg-[#5A81FA] text-white rounded-full flex items-center justify-center font-semibold text-[10px]">
              JH
            </div>
            <span className="text-xs font-medium text-slate-800">Jonathan Higgins</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  );
};
