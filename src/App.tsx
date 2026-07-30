import React, { useState } from 'react';
import { 
  ConstructionDocument, 
  AuditLogItem, 
  UserRole, 
  DocumentVersion, 
  DocumentStatus, 
  ScanResult,
  Project
} from './types';
import { INITIAL_DOCUMENTS, INITIAL_AUDIT_LOGS, INITIAL_PROJECTS } from './data/mockData';
import { LeftNavRail } from './components/LeftNavRail';
import { ContextSidebar } from './components/ContextSidebar';
import { TopWorkspaceHeader } from './components/TopWorkspaceHeader';
import { DocumentRegister } from './components/DocumentRegister';
import { DocumentCreatorHub } from './components/DocumentCreatorHub';
import { ProjectPhaseHome } from './components/ProjectPhaseHome';
import { ProjectRegistryHome } from './components/ProjectRegistryHome';
import { DocumentDetailModal } from './components/DocumentDetailModal';
import { PrintStickerModal } from './components/PrintStickerModal';
import { MobileScanner } from './components/MobileScanner';
import { DrawingCompare } from './components/DrawingCompare';
import { ApprovalWorkflow } from './components/ApprovalWorkflow';
import { SoftwareDirectory } from './components/SoftwareDirectory';
import { AuditLogs } from './components/AuditLogs';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedPhaseTag, setSelectedPhaseTag] = useState<string>('ALL');
  const [userRole, setUserRole] = useState<UserRole>('Doc Control Lead');
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  // Core Data State
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [documents, setDocuments] = useState<ConstructionDocument[]>(INITIAL_DOCUMENTS);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(INITIAL_AUDIT_LOGS);

  // Active Modals & Selected Objects
  const [selectedDocumentDetail, setSelectedDocumentDetail] = useState<ConstructionDocument | null>(null);
  const [selectedStickerDoc, setSelectedStickerDoc] = useState<{ doc: ConstructionDocument; ver?: DocumentVersion } | null>(null);
  const [compareDoc, setCompareDoc] = useState<ConstructionDocument | null>(null);

  // Add New Project
  const handleAddNewProject = (newProject: Project) => {
    setProjects((prev) => [newProject, ...prev]);
    addAuditLog(
      newProject.id,
      newProject.name,
      'UPLOAD_NEW',
      `Registered new project profile ${newProject.projectNumber} (${newProject.name}) under ISO standard ${newProject.isoCode}.`
    );
  };

  // Helper to append new Audit Log item
  const addAuditLog = (
    docId: string,
    docTitle: string,
    action: AuditLogItem['action'],
    details: string
  ) => {
    const newLog: AuditLogItem = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString(),
      docId,
      docTitle,
      action,
      user: `${userRole} User`,
      role: userRole,
      details,
      ipAddress: '198.51.100.24',
      device: 'BuildDoc Workstation / Mobile',
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Add new Document
  const handleAddNewDocument = (newDoc: ConstructionDocument) => {
    setDocuments((prev) => [newDoc, ...prev]);

    // Update Project doc counter to maintain accurate two-way linkage
    setProjects((prev) =>
      prev.map((p) => {
        if (
          p.name.toLowerCase().includes(newDoc.project.toLowerCase()) ||
          newDoc.project.toLowerCase().includes(p.name.toLowerCase()) ||
          p.projectNumber.toLowerCase() === newDoc.project.toLowerCase() ||
          p.id === newDoc.project
        ) {
          return { ...p, totalDocs: p.totalDocs + 1 };
        }
        return p;
      })
    );

    addAuditLog(
      newDoc.id,
      newDoc.title,
      'UPLOAD_NEW',
      `Registered new document v1.0 under project ${newDoc.project}. Initial QR barcode generated and verified.`
    );
  };

  // Upgrade Version (e.g. v2.3 -> v2.4)
  const handleUploadRevision = (
    docId: string,
    newVersionStr: string,
    notes: string,
    changes: string[]
  ) => {
    const timestamp = new Date().toISOString();

    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id !== docId) return doc;

        // Mark existing versions as superseded
        const updatedOldVersions = doc.versions.map((v) => ({
          ...v,
          status: 'superseded' as DocumentStatus,
          qrPayload: {
            ...v.qrPayload,
            status: 'superseded' as DocumentStatus,
          },
        }));

        const newVersionObj: DocumentVersion = {
          version: newVersionStr,
          uploadedAt: timestamp,
          uploadedBy: `${userRole}`,
          role: userRole,
          notes,
          status: 'approved',
          hash: `a3f599${Math.floor(100000 + Math.random() * 900000)}v${newVersionStr.replace('.', '')}`,
          approvedBy: 'Doc Control Lead',
          approvedAt: timestamp,
          changesSummary: changes,
          qrPayload: {
            docId: doc.id,
            version: newVersionStr,
            timestamp,
            hash: `a3f599${Math.floor(100000 + Math.random() * 900000)}v${newVersionStr.replace('.', '')}`,
            status: 'approved',
            project: doc.project,
            discipline: doc.discipline,
          },
        };

        const updatedDoc: ConstructionDocument = {
          ...doc,
          currentVersion: newVersionStr,
          status: 'approved',
          updatedAt: timestamp,
          versions: [newVersionObj, ...updatedOldVersions],
        };

        // Update detail modal state if currently open
        if (selectedDocumentDetail && selectedDocumentDetail.id === docId) {
          setSelectedDocumentDetail(updatedDoc);
        }

        return updatedDoc;
      })
    );

    const targetDoc = documents.find((d) => d.id === docId);
    if (targetDoc) {
      addAuditLog(
        docId,
        targetDoc.title,
        'VERSION_UPGRADE',
        `Published revision v${newVersionStr}. All previous versions automatically invalidated.`
      );
    }
  };

  // Record Mobile QR Scan Result into Audit Logs
  const handleRecordScanResult = (result: ScanResult) => {
    if (result.matchedDocument) {
      const isSuperseded = result.statusResult === 'SUPERSEDED';
      addAuditLog(
        result.matchedDocument.id,
        result.matchedDocument.title,
        isSuperseded ? 'QR_SCAN_SUPERSEDED_ALERT' : 'QR_SCAN_VERIFIED',
        isSuperseded
          ? `SCANNED OBSOLETE VERSION v${result.matchedVersion?.version || result.scannedPayload?.version}! System blocked work and redirected to v${result.latestVersionAvailable}.`
          : `Verified current approved version v${result.matchedVersion?.version} on site.`
      );
    }
  };

  // Approval Stage update
  const handleUpdateReviewStage = (
    docId: string,
    newStage: ConstructionDocument['reviewStage'],
    newStatus: DocumentStatus
  ) => {
    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id !== docId) return doc;

        const updated: ConstructionDocument = {
          ...doc,
          reviewStage: newStage,
          status: newStatus,
          updatedAt: new Date().toISOString(),
        };

        if (selectedDocumentDetail && selectedDocumentDetail.id === docId) {
          setSelectedDocumentDetail(updated);
        }

        return updated;
      })
    );

    const doc = documents.find((d) => d.id === docId);
    if (doc) {
      addAuditLog(
        docId,
        doc.title,
        'APPROVAL_GRANTED',
        `Review stage advanced to "${newStage}" with verdict: ${newStatus.toUpperCase()}.`
      );
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 text-slate-900 font-sans antialiased overflow-hidden">
      {/* Column 1: Leftmost Dark Nav Rail */}
      <LeftNavRail
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={setUserRole}
        isOffline={isOffline}
        setIsOffline={setIsOffline}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Column 2: Context / Profile Drawer */}
      {isSidebarOpen && (
        <ContextSidebar
          selectedDoc={selectedDocumentDetail}
          totalDocsCount={documents.length}
          userRole={userRole}
          openScanner={() => setActiveTab('scanner')}
          openDocDetail={(doc) => setSelectedDocumentDetail(doc)}
          recentDocuments={documents}
        />
      )}

      {/* Column 3: Main Workspace Container */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden bg-slate-100">
        {/* Top Header Controls Bar */}
        <TopWorkspaceHeader
          searchQuery={globalSearchQuery}
          setSearchQuery={setGlobalSearchQuery}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenAddNewModal={() => setActiveTab('creator')}
          openScanner={() => setActiveTab('scanner')}
          userRole={userRole}
          totalDocsCount={documents.length}
        />

        {/* Main Content Scroll Container */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
          {activeTab === 'home' && (
            <ProjectRegistryHome
              projects={projects}
              documents={documents}
              onAddNewProject={handleAddNewProject}
              onAddNewDocument={handleAddNewDocument}
              onSelectDocument={(doc) => setSelectedDocumentDetail(doc)}
              userRole={userRole}
              onOpenStickerModal={(doc) => setSelectedStickerDoc({ doc })}
            />
          )}

          {activeTab === 'phases' && (
            <ProjectPhaseHome
              documents={documents}
              onSelectPhase={(phaseTag) => {
                setSelectedPhaseTag(phaseTag);
                setActiveTab('register');
              }}
              onOpenCreator={() => setActiveTab('creator')}
              onOpenScanner={() => setActiveTab('scanner')}
              onSelectDocument={(doc) => setSelectedDocumentDetail(doc)}
              userRole={userRole}
            />
          )}

          {activeTab === 'register' && (
            <DocumentRegister
              documents={documents}
              projects={projects}
              onSelectDocument={(doc) => setSelectedDocumentDetail(doc)}
              onOpenStickerModal={(doc) => setSelectedStickerDoc({ doc })}
              onOpenCompare={(doc) => {
                setCompareDoc(doc);
                setActiveTab('compare');
              }}
              onAddNewDocument={handleAddNewDocument}
              userRole={userRole}
              selectedPhase={selectedPhaseTag}
              onClearPhaseFilter={() => setSelectedPhaseTag('ALL')}
            />
          )}

          {activeTab === 'creator' && (
            <DocumentCreatorHub
              projects={projects}
              onAddNewDocument={(newDoc) => {
                handleAddNewDocument(newDoc);
                setActiveTab('register');
              }}
              userRole={userRole}
              onOpenStickerModal={(doc) => setSelectedStickerDoc({ doc })}
            />
          )}

          {activeTab === 'scanner' && (
            <MobileScanner
              documents={documents}
              userRole={userRole}
              isOffline={isOffline}
              onRecordScanResult={handleRecordScanResult}
              onSelectDocument={(doc) => {
                setSelectedDocumentDetail(doc);
                setActiveTab('register');
              }}
            />
          )}

          {activeTab === 'compare' && (
            <DrawingCompare
              document={compareDoc}
              documents={documents}
              onSelectDocToCompare={(doc) => setCompareDoc(doc)}
            />
          )}

          {activeTab === 'workflow' && (
            <ApprovalWorkflow
              documents={documents}
              onUpdateReviewStage={handleUpdateReviewStage}
              userRole={userRole}
              onOpenDocument={(doc) => setSelectedDocumentDetail(doc)}
            />
          )}

          {activeTab === 'solutions' && <SoftwareDirectory />}

          {activeTab === 'audit' && <AuditLogs logs={auditLogs} />}
        </main>
      </div>

      {/* Modals & Drawers */}
      {selectedDocumentDetail && (
        <DocumentDetailModal
          document={selectedDocumentDetail}
          onClose={() => setSelectedDocumentDetail(null)}
          onUploadRevision={handleUploadRevision}
          onOpenStickerModal={(doc, ver) => setSelectedStickerDoc({ doc, ver })}
          onOpenCompare={(doc) => {
            setSelectedDocumentDetail(null);
            setCompareDoc(doc);
            setActiveTab('compare');
          }}
          userRole={userRole}
        />
      )}

      {selectedStickerDoc && (
        <PrintStickerModal
          document={selectedStickerDoc.doc}
          version={selectedStickerDoc.ver}
          onClose={() => setSelectedStickerDoc(null)}
        />
      )}
    </div>
  );
}

