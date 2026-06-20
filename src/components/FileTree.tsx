// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { File, Folder, FolderOpen, Download, Upload, Trash2, Edit2, FilePlus, Search, X, Copy, FolderPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { FileStore } from '../lib/fileStore';
import { FileIcon } from './FileIcon';

interface FileTreeProps {
  files: FileStore;
  selectedFile: string | null;
  workspaceName?: string;
  onSelect: (path: string) => void;
  onDownload: (path: string) => void;
  onDownloadZip: () => void;
  onImportZip: () => void;
  onDelete?: (path: string) => void;
  onRename?: (oldPath: string, newPath: string) => void;
  onCreateFile?: (path: string) => void;
  onCreateFolder?: (path: string) => void;
  onFolderExpand?: (path: string) => void;
  showDetails?: boolean;
}

interface ContextMenuState {
  x: number;
  y: number;
  path: string;
  isFile: boolean;
}

export function FileTree({ files, selectedFile, workspaceName, onSelect, onDownload, onDownloadZip, onImportZip, onDelete, onRename, onCreateFile, onFolderExpand, showDetails = false }: FileTreeProps) {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['/']));
  const [searchQuery, setSearchQuery] = useState('');
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Persistence for expanded folders
  useEffect(() => {
    if (workspaceName) {
      const saved = localStorage.getItem(`expanded_folders_${workspaceName}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setExpandedFolders(new Set(parsed));
          }
        } catch (e) {
          console.error('Failed to load expanded folders', e);
        }
      } else {
        setExpandedFolders(new Set(['/']));
      }
    }
  }, [workspaceName]);

  useEffect(() => {
    if (workspaceName && expandedFolders.size > 0) {
      localStorage.setItem(`expanded_folders_${workspaceName}`, JSON.stringify(Array.from(expandedFolders)));
    }
  }, [expandedFolders, workspaceName]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setContextMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleFolder = (folder: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folder)) {
      newExpanded.delete(folder);
    } else {
      newExpanded.add(folder);
      if (onFolderExpand) onFolderExpand(folder);
    }
    setExpandedFolders(newExpanded);
  };

  const handleContextMenu = (e: React.MouseEvent, path: string, isFile: boolean) => {
    e.preventDefault();
    // Ensure menu stays within viewport
    const x = Math.min(e.clientX, window.innerWidth - 180);
    const y = Math.min(e.clientY, window.innerHeight - 200);
    setContextMenu({
      x,
      y,
      path,
      isFile
    });
  };

  const copyPath = (path: string) => {
    navigator.clipboard.writeText(path);
    setContextMenu(null);
  };

  const handleRename = (path: string) => {
    const name = path.split('/').pop() || '';
    const newName = window.prompt('Enter new name:', name);
    if (newName && newName !== name) {
      const parts = path.split('/');
      parts[parts.length - 1] = newName;
      const newPath = parts.join('/');
      if (onRename) onRename(path, newPath);
    }
    setContextMenu(null);
  };

  const handleCreateFile = (parentFolder: string) => {
    const fileName = window.prompt('Enter new file name:');
    if (fileName) {
      const newPath = parentFolder === '/' ? fileName : `${parentFolder}${fileName}`;
      if (onCreateFile) onCreateFile(newPath);
    }
    setContextMenu(null);
  };

  const handleCreateFolder = (parentFolder: string) => {
    const folderName = window.prompt('Enter new folder name:');
    if (folderName) {
      const newPath = parentFolder === '/' ? `${folderName}/` : `${parentFolder}${folderName}/`;
      if (onCreateFolder) onCreateFolder(newPath);
    }
    setContextMenu(null);
  };

  // Build tree
  const tree: any = {};
  Object.keys(files).forEach(path => {
    if (!path || path === '/') return;
    const parts = path.split('/').filter(Boolean);
    let current = tree;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (i === parts.length - 1) {
        if (files[path].isDir) {
          if (!current[part]) current[part] = { _isDir: true };
        } else {
          current[part] = { _isFile: true, path };
        }
      } else {
        if (!current[part]) current[part] = { _isDir: true };
        current = current[part];
      }
    }
  });

  const matchesSearch = (name: string, path: string, isFile: boolean, node: any): boolean => {
    if (!searchQuery) return true;
    const lowerQuery = searchQuery.toLowerCase();
    
    // Check if the current node matches
    if (name.toLowerCase().includes(lowerQuery)) return true;
    
    // If it's a folder, check if any of its children match
    if (!isFile) {
      return Object.keys(node).some(key => {
        if (key.startsWith('_') || key === 'path') return false;
        const childIsFile = node[key]._isFile;
        const childPath = childIsFile ? node[key].path : `${path}${key}/`;
        return matchesSearch(key, childPath, childIsFile, node[key]);
      });
    }
    
    return false;
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const renderTree = (node: any, pathPrefix: string = '', depth: number = 0) => {
    const sortedKeys = Object.keys(node).sort((a, b) => {
      if (a.startsWith('_') || a === 'path') return 1;
      if (b.startsWith('_') || b === 'path') return -1;
      
      const aIsFile = node[a]._isFile;
      const bIsFile = node[b]._isFile;
      if (aIsFile && !bIsFile) return 1;
      if (!aIsFile && bIsFile) return -1;
      return a.localeCompare(b);
    }).filter(key => {
      if (key.startsWith('_') || key === 'path') return false;
      const isFile = node[key]._isFile;
      const fullPath = isFile ? node[key].path : `${pathPrefix}${key}/`;
      return matchesSearch(key, fullPath, isFile, node[key]);
    });

    return (
      <AnimatePresence initial={false}>
        {sortedKeys.map(key => {
          const isFile = node[key]._isFile;
          const fullPath = isFile ? node[key].path : `${pathPrefix}${key}/`;
          const isExpanded = expandedFolders.has(fullPath) || depth === 0 || searchQuery !== ''; // auto expand if searching
          
          if (isFile) {
            const fileData = files[fullPath];
            return (
              <motion.div
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ 
                  opacity: 1, 
                  x: 0,
                  backgroundColor: fileData.isNew 
                    ? ['rgba(74, 222, 128, 0.2)', 'rgba(0,0,0,0)'] 
                    : fileData.isModified 
                      ? ['rgba(96, 165, 250, 0.2)', 'rgba(0,0,0,0)'] 
                      : 'rgba(0,0,0,0)',
                  transitionEnd: { backgroundColor: '' }
                }}
                exit={{ opacity: 0, scale: 0.95, backgroundColor: 'rgba(248, 113, 113, 0.2)' }}
                transition={{ duration: 0.5 }}
                key={`file-${fullPath}`}
                role="button"
                tabIndex={0}
                className={`flex items-center justify-between group cursor-pointer hover:bg-surface-accent/50 py-1 px-2 focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none ${selectedFile === fullPath ? 'bg-surface-accent text-text-primary' : 'text-text-subtle'}`}
                style={{ paddingLeft: `${depth * 12 + 8}px` }}
                onClick={() => onSelect(fullPath)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(fullPath);
                  }
                }}
                onContextMenu={(e) => handleContextMenu(e, fullPath, true)}
                aria-selected={selectedFile === fullPath}
                aria-label={`File: ${key}`}
              >
                <div className="flex items-center gap-2 truncate flex-1">
                  <FileIcon filename={key} className="w-4 h-4" />
                  <span className="truncate text-sm">{key}</span>
                  {showDetails && fileData.isNew && <span className="text-[10px] px-1 bg-green-900/50 text-green-400 rounded shrink-0">NEW</span>}
                  {showDetails && fileData.isModified && <span className="text-[10px] px-1 bg-blue-900/50 text-blue-400 rounded shrink-0">MODIFIED</span>}
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  {showDetails && <span className="text-[10px] text-text-subtle w-16 text-right tabular-nums">{formatSize(fileData.size || 0)}</span>}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => { e.stopPropagation(); onDownload(fullPath); }}
                      className="p-1 hover:bg-surface-accent rounded text-text-subtle hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
                      title="Download file"
                      aria-label="Download file"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    {onRename && (
                      <button
                        onClick={(e) => { e.stopPropagation(); onRename(fullPath); }}
                        className="p-1 hover:bg-surface-accent rounded text-text-subtle hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
                        title="Rename file"
                        aria-label="Rename file"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={(e) => { e.stopPropagation(); onDelete(fullPath); }}
                        className="p-1 hover:bg-accent-security/20 rounded text-accent-security hover:opacity-80 focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
                        title="Delete file"
                        aria-label="Delete file"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          } else {
            return (
              <motion.div layout key={`folder-${fullPath}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.95 }}>
                <div
                  role="button"
                  tabIndex={0}
                  className="flex items-center gap-2 cursor-pointer hover:bg-surface-accent/50 py-1 px-2 text-text-subtle focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
                  style={{ paddingLeft: `${depth * 12 + 8}px` }}
                  onClick={() => toggleFolder(fullPath)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleFolder(fullPath);
                    }
                  }}
                  onContextMenu={(e) => handleContextMenu(e, fullPath, false)}
                  aria-expanded={isExpanded}
                  aria-label={`Folder: ${key}`}
                >
                  {isExpanded ? <FolderOpen className="w-4 h-4 text-accent-intel" /> : <Folder className="w-4 h-4 text-accent-intel" />}
                  <span className="text-sm">{key}</span>
                </div>
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      {renderTree(node[key], fullPath, depth + 1)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          }
        })}
      </AnimatePresence>
    );
  };

  return (
    <div className="flex flex-col h-full bg-surface-card border-l border-border-subtle relative">
      <div className="flex flex-col border-b border-border-subtle">
        <div className="flex items-center justify-between px-4 py-2">
          <span className="text-xs font-semibold text-text-subtle uppercase tracking-wider">Explorer</span>
          <div className="flex items-center gap-1">
            <button
              onClick={onImportZip}
              className="p-1 text-text-subtle hover:text-text-primary hover:bg-surface-accent rounded transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
              title="Import ZIP"
              aria-label="Import ZIP"
            >
              <Upload className="w-4 h-4" />
            </button>
            {onCreateFile && (
              <button
                onClick={() => handleCreateFile('/')}
                className="p-1 text-text-subtle hover:text-text-primary hover:bg-surface-accent rounded transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
                title="New File"
                aria-label="New File"
              >
                <FilePlus className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => handleCreateFolder('/')}
              className="p-1 text-text-subtle hover:text-text-primary hover:bg-surface-accent rounded transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
              title="New Folder"
              aria-label="New Folder"
            >
              <FolderPlus className="w-4 h-4" />
            </button>
            <button
              onClick={onDownloadZip}
              className="p-1 text-accent-intel hover:opacity-80 hover:bg-surface-accent rounded transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
              title="Download ZIP"
              aria-label="Download ZIP"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* Search Input */}
        <div className="px-3 pb-2">
          <div className="relative group">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-subtle group-focus-within:text-accent-intel transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files..."
              className="w-full bg-surface-base border border-border-subtle rounded-md pl-8 pr-8 py-1 text-xs text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-intel/50 transition-all"
              aria-label="Search files"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 hover:bg-surface-accent rounded text-text-subtle hover:text-text-primary transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
                aria-label="Clear search"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center px-4 py-1 text-[10px] text-text-subtle border-b border-border-subtle">
          <span className="flex-1">Name</span>
          <span className="w-16 text-right">Size</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-2 custom-scrollbar">
        {Object.keys(files).length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full px-4 text-center space-y-3 opacity-50">
            <Folder className="w-8 h-8 text-text-subtle" />
            <div className="text-xs text-text-subtle italic">
              No files in this workspace.<br/>
              Create a file to get started.
            </div>
          </div>
        ) : (
          renderTree(tree)
        )}
      </div>

      {/* Context Menu */}
      <AnimatePresence>
        {contextMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            ref={menuRef}
            className="fixed z-[100] bg-surface-card border border-border-subtle rounded-md shadow-xl py-1 min-w-[160px]"
            style={{ top: contextMenu.y, left: contextMenu.x }}
          >
            <button
              onClick={() => { onSelect(contextMenu.path); setContextMenu(null); }}
              className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-text-subtle hover:bg-surface-accent hover:text-text-primary transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
            >
              <FileIcon filename={contextMenu.path} className="w-4 h-4" />
              Open
            </button>
            <button
              onClick={() => copyPath(contextMenu.path)}
              className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-text-subtle hover:bg-surface-accent hover:text-text-primary transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
            >
              <Copy className="w-4 h-4" />
              Copy Path
            </button>
            {!contextMenu.isFile && (
              <>
                <button
                  onClick={() => handleCreateFile(contextMenu.path)}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-text-subtle hover:bg-surface-accent hover:text-text-primary transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
                >
                  <FilePlus className="w-4 h-4 text-accent-ops" />
                  New File
                </button>
                <button
                  onClick={() => handleCreateFolder(contextMenu.path)}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-text-subtle hover:bg-surface-accent hover:text-text-primary transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
                >
                  <FolderPlus className="w-4 h-4 text-accent-intel" />
                  New Folder
                </button>
              </>
            )}
            <div className="h-px bg-border-subtle my-1" />
            {onRename && (
              <button
                onClick={() => handleRename(contextMenu.path)}
                className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-text-subtle hover:bg-surface-accent hover:text-text-primary transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
              >
                <Edit2 className="w-4 h-4" />
                Rename
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => { onDelete(contextMenu.path); setContextMenu(null); }}
                className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-accent-security hover:bg-surface-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            )}
            <div className="h-px bg-border-subtle my-1" />
            <button
              onClick={() => { onDownload(contextMenu.path); setContextMenu(null); }}
              className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-text-subtle hover:bg-surface-accent hover:text-text-primary transition-colors focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
