import React, { useState } from 'react';
import { X, Download, Upload, FilePlus, Settings, Key, Search, FolderOpen, Plus, ChevronDown, ChevronRight, GitBranch, Terminal, Zap, CheckCircle2, Bug } from 'lucide-react';
import { FileTree } from './FileTree';
import { FileStore } from '../lib/fileStore';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  fileStore: FileStore;
  selectedFile: string | null;
  onSelectFile: (path: string, line?: number) => void;
  onDownloadFile: (path: string) => void;
  onDownloadZip: () => void;
  onImportZip: () => void;
  onDeleteFile: (path: string) => void;
  onRenameFile: (oldPath: string) => void;
  onCreateFile: () => void;
  onFolderExpand: (path: string) => void;
  onSaveAll: () => void;
  onNewSession: () => void;
  onShowKeyModal: () => void;
  onShowSettingsModal: () => void;
  onShowWorkspaceModal: () => void;
  onShowCommandPalette: () => void;
  onShowSearchPanel: () => void;
  model: string;
  onModelChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  workspaceName: string;
}

export function MobileSidebar({
  onClose,
  fileStore,
  selectedFile,
  onSelectFile,
  onDownloadFile,
  onDownloadZip,
  onImportZip,
  onDeleteFile,
  onRenameFile,
  onCreateFile,
  onFolderExpand,
  onSaveAll,
  onNewSession,
  onShowKeyModal,
  onShowSettingsModal,
  onShowWorkspaceModal,
  onShowCommandPalette,
  onShowSearchPanel,
  model,
  onModelChange,
  workspaceName
}: MobileSidebarProps) {
  const [isProjectFilesOpen, setIsProjectFilesOpen] = useState(true);

  return (
    <div className="flex flex-col h-full bg-surface-base text-text-primary">
      {/* Header */}
      <div className="flex items-center justify-between bg-surface-card border-b border-border-subtle px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg text-accent-intel">&gt;_</span>
          <span className="font-bold text-lg text-text-primary">RapidForge</span>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-surface-accent rounded" aria-label="Close Sidebar">
          <X className="w-5 h-5 text-text-subtle" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Current Workspace */}
        <div className="p-4 border-b border-border-subtle">
          <div className="text-[10px] font-bold text-text-subtle uppercase tracking-widest mb-2">CURRENT WORKSPACE</div>
          <div className="flex items-center justify-between bg-surface-card p-3 rounded-lg border border-border-subtle">
            <div className="flex items-center gap-2 text-accent-intel">
              <FolderOpen className="w-4 h-4" />
              <span className="text-sm truncate">{workspaceName ? workspaceName.split('/').pop() : 'Default'}</span>
            </div>
            <button onClick={onShowWorkspaceModal} className="text-xs text-accent-intel hover:underline">Switch</button>
          </div>
        </div>

        {/* Project Files */}
        <div className="border-b border-border-subtle">
          <button 
            onClick={() => setIsProjectFilesOpen(!isProjectFilesOpen)}
            className="flex items-center justify-between w-full p-4 hover:bg-surface-card"
          >
            <div className="flex items-center gap-2 font-bold text-sm text-text-primary">
              <FilePlus className="w-4 h-4" /> Project Files
            </div>
            {isProjectFilesOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
          {isProjectFilesOpen && (
            <div className="px-4 pb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-text-subtle uppercase tracking-widest">EXPLORER</span>
                <div className="flex gap-2">
                  <button onClick={onCreateFile} className="p-1 hover:bg-surface-accent rounded" aria-label="New File"><FilePlus className="w-4 h-4 text-text-subtle" /></button>
                  <button onClick={onDownloadZip} className="p-1 hover:bg-surface-accent rounded" aria-label="Download ZIP"><Download className="w-4 h-4 text-text-subtle" /></button>
                </div>
              </div>
              <input type="text" placeholder="Search files..." className="w-full bg-surface-card border border-border-subtle rounded px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-1 focus:ring-accent-intel/50" />
              <FileTree
                files={fileStore}
                selectedFile={selectedFile}
                workspaceName={workspaceName}
                onSelect={onSelectFile}
                onDownload={onDownloadFile}
                onDownloadZip={onDownloadZip}
                onImportZip={onImportZip}
                onDelete={onDeleteFile}
                onRename={onRenameFile}
                onCreateFile={onCreateFile}
                onFolderExpand={onFolderExpand}
                showDetails={true}
              />
            </div>
          )}
        </div>

        {/* Other Sections */}
        <button onClick={() => { onClose(); onShowSearchPanel(); }} className="flex items-center gap-3 w-full p-4 hover:bg-surface-card border-b border-border-subtle">
          <Search className="w-4 h-4 text-text-subtle" /> <span className="text-sm">Global Search</span>
        </button>
        <button onClick={() => { onClose(); onShowCommandPalette(); }} className="flex items-center gap-3 w-full p-4 hover:bg-surface-card border-b border-border-subtle">
          <Zap className="w-4 h-4 text-text-subtle" /> <span className="text-sm">Quick Actions</span>
        </button>
        <button 
          onClick={() => { 
            onClose(); 
            // We need a way to set the bottom tab from here, or just trigger the view
            // In App.tsx, setBottomTab('debug') and setMobileView('preview')
            (window as any).setBottomTab?.('debug');
            (window as any).setMobileView?.('preview');
          }} 
          className="flex items-center gap-3 w-full p-4 hover:bg-surface-card border-b border-border-subtle"
        >
          <Bug className="w-4 h-4 text-text-subtle" /> <span className="text-sm">Live Debugger</span>
        </button>
        <button onClick={onShowSettingsModal} className="flex items-center gap-3 w-full p-4 hover:bg-surface-card border-b border-border-subtle">
          <Settings className="w-4 h-4 text-text-subtle" /> <span className="text-sm">Settings & AI</span>
        </button>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border-subtle bg-surface-card flex items-center justify-between text-[10px] text-text-subtle">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-500" /> CONNECTED
        </div>
        <div>v1.2.0</div>
      </div>
    </div>
  );
}
