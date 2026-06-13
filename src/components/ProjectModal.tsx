import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { X, Plus, Trash2, Download, Upload, FolderOpen } from 'lucide-react';
import { Project } from '../lib/projectStore';

interface ProjectModalProps {
  projects: Project[];
  currentProjectId: string | null;
  onClose: () => void;
  onSwitchProject: (id: string) => void;
  onCreateProject: (name: string) => void;
  onDeleteProject: (id: string) => void;
  onImportProject: (file: File) => void;
}

export function ProjectModal({
  projects,
  currentProjectId,
  onClose,
  onSwitchProject,
  onCreateProject,
  onDeleteProject,
  onImportProject
}: ProjectModalProps) {
  const [newProjectName, setNewProjectName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      onCreateProject(newProjectName.trim());
      setNewProjectName('');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportProject(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-surface-card border border-border-subtle rounded-xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[80vh]"
      >
        <div className="flex items-center justify-between p-4 border-b border-border-subtle">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-accent-intel" />
            Projects
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-surface-accent rounded-md transition-colors text-text-primary" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 border-b border-border-subtle bg-surface-base">
          <form onSubmit={handleCreate} className="flex gap-2">
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="New project name..."
              className="flex-1 bg-surface-accent border border-border-subtle rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-accent-intel"
            />
            <button
              type="submit"
              disabled={!newProjectName.trim()}
              className="flex items-center gap-2 px-4 py-2 bg-accent-intel text-white rounded-md hover:opacity-90 transition-colors text-sm font-medium disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              Create
            </button>
          </form>
          <div className="mt-3 flex items-center gap-2">
            <input
              type="file"
              accept=".zip"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 bg-surface-accent text-text-primary border border-border-subtle rounded-md hover:opacity-90 transition-colors text-sm font-medium"
              aria-label="Import Project ZIP"
            >
              <Upload className="w-4 h-4" />
              Import ZIP
            </button>
            <span className="text-xs text-text-subtle">Import a previously exported RapidForge project</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {projects.length === 0 ? (
            <div className="text-center text-text-subtle py-8 italic">
              No saved projects yet. Create one above!
            </div>
          ) : (
            projects.sort((a, b) => b.updatedAt - a.updatedAt).map(project => (
              <div
                key={project.id}
                className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                  project.id === currentProjectId
                    ? 'bg-surface-base border-accent-intel'
                    : 'bg-surface-card border-border-subtle hover:border-text-subtle'
                }`}
              >
                <div 
                  className="flex-1 cursor-pointer"
                  onClick={() => onSwitchProject(project.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Switch to project: ${project.name}`}
                >
                  <div className="font-medium text-text-primary flex items-center gap-2">
                    {project.name}
                    {project.id === currentProjectId && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-accent-intel/20 text-accent-intel rounded uppercase tracking-wider">Active</span>
                    )}
                  </div>
                  <div className="text-xs text-text-subtle mt-1">
                    {Object.keys(project.files).length} files • Last updated {new Date(project.updatedAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => onDeleteProject(project.id)}
                    className="p-2 text-text-subtle hover:text-accent-security hover:bg-accent-security/10 rounded-md transition-colors"
                    title="Delete Project"
                    aria-label={`Delete project: ${project.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
