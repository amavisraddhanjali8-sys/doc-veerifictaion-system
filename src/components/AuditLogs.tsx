import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Download, 
  Filter, 
  QrCode, 
  AlertTriangle, 
  CheckCircle2, 
  UploadCloud, 
  UserCheck, 
  Smartphone, 
  Laptop,
  Clock
} from 'lucide-react';
import { AuditLogItem } from '../types';

interface AuditLogsProps {
  logs: AuditLogItem[];
}

export const AuditLogs: React.FC<AuditLogsProps> = ({ logs }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedActionFilter, setSelectedActionFilter] = useState('ALL');

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.docId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.docTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesAction = selectedActionFilter === 'ALL' || log.action === selectedActionFilter;

    return matchesSearch && matchesAction;
  });

  const handleExportCSV = () => {
    const headers = ['Log ID', 'Timestamp', 'Doc ID', 'Doc Title', 'Action', 'User', 'Role', 'Details', 'Device', 'IP Address'];
    const rows = filteredLogs.map((l) => [
      l.id,
      l.timestamp,
      l.docId,
      `"${l.docTitle.replace(/"/g, '""')}"`,
      l.action,
      l.user,
      l.role,
      `"${l.details.replace(/"/g, '""')}"`,
      l.device,
      l.ipAddress,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `BuildDoc_Security_Audit_Log_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              IMMUTABLE SECURITY AUDIT LOG
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 mt-2">
            System Action & Field QR Verification Logs
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 max-w-xl">
            Every drawing upload, version supersession, QR scan, and approval decision is cryptographically logged with user identity, device, timestamp, and location.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-2.5 px-4 rounded-xl transition-colors shadow-2xs cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Audit Log (CSV)</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white border border-slate-200 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-3 text-xs shadow-xs">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by doc ID, title, user, or scan details..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
          />
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-500 shrink-0" />
          <select
            value={selectedActionFilter}
            onChange={(e) => setSelectedActionFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-lg px-3 py-2 focus:outline-none focus:bg-white cursor-pointer"
          >
            <option value="ALL">All Event Types</option>
            <option value="QR_SCAN_SUPERSEDED_ALERT">❌ Superseded Alerts</option>
            <option value="QR_SCAN_VERIFIED">✅ Verified Scans</option>
            <option value="VERSION_UPGRADE">Uploads & Revisions</option>
            <option value="APPROVAL_GRANTED">Approvals</option>
            <option value="STICKER_PRINTED">Stickers Printed</option>
          </select>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 font-bold">Timestamp & Log ID</th>
                <th className="py-3.5 px-4 font-bold">Event Type</th>
                <th className="py-3.5 px-4 font-bold">Target Document</th>
                <th className="py-3.5 px-4 font-bold">User / Role</th>
                <th className="py-3.5 px-4 font-bold">Action Details</th>
                <th className="py-3.5 px-4 font-bold">Device & IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No security audit logs match current search filters.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono">
                      <div className="text-slate-900 font-bold">{new Date(log.timestamp).toLocaleString()}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{log.id}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded text-[10px] font-extrabold uppercase ${
                          log.action === 'QR_SCAN_SUPERSEDED_ALERT'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : log.action === 'QR_SCAN_VERIFIED'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : log.action === 'VERSION_UPGRADE'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {log.action === 'QR_SCAN_SUPERSEDED_ALERT' && <AlertTriangle className="w-3 h-3 text-rose-600" />}
                        {log.action === 'QR_SCAN_VERIFIED' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                        <span>{log.action.replace(/_/g, ' ')}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono max-w-xs">
                      <div className="font-extrabold text-blue-600">{log.docId}</div>
                      <div className="text-[11px] text-slate-700 truncate font-sans">{log.docTitle}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{log.user}</div>
                      <div className="text-[10px] text-slate-500">{log.role}</div>
                    </td>

                    <td className="py-3.5 px-4 max-w-md">
                      <p className="text-slate-600 text-xs leading-snug">{log.details}</p>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500">
                      <div>{log.device}</div>
                      <div className="text-[10px] text-slate-400">{log.ipAddress}</div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
