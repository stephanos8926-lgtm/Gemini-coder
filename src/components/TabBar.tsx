import React from 'react';
import { X } from 'lucide-react';
import { useFileStore } from '../store/useFileStore';

export const TabBar: React.FC = () => {
  const { RW_openFiles, RW_activeFile, setActiveFile, closeFile } = useFileStore();

  if (RW_openFiles.length === 0) return null;

  const handleKeyDown = (e: React.KeyboardEvent, path: string, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveFile(path);
    } else if (e.key === 'ArrowRight') {
      const nextIndex = (index + 1) % RW_openFiles.length;
      setActiveFile(RW_openFiles[nextIndex]);
    } else if (e.key === 'ArrowLeft') {
      const prevIndex = (index - 1 + RW_openFiles.length) % RW_openFiles.length;
      setActiveFile(RW_openFiles[prevIndex]);
    }
  };

  return (
    <div
      className="flex bg-surface-card h-10 border-b border-border-subtle overflow-x-auto no-scrollbar scroll-smooth"
      role="tablist"
      aria-label="Open files"
    >
      {RW_openFiles.map((path, index) => {
        const fileName = path.split('/').pop() || path;
        const isActive = RW_activeFile === path;
        
        return (
          <div
            key={path}
            role="tab"
            aria-selected={isActive}
            aria-controls={`editor-${path}`}
            id={`tab-${path}`}
            tabIndex={isActive ? 0 : -1}
            aria-label={`Tab for ${fileName}`}
            className={`group flex items-center min-w-[140px] max-w-[240px] border-r border-border-subtle px-4 cursor-pointer text-[13px] relative transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-intel/50
              ${isActive ? 'bg-surface-base text-text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-accent-intel' : 'bg-surface-card text-text-subtle hover:bg-surface-hover'}`}
            onClick={() => setActiveFile(path)}
            onKeyDown={(e) => handleKeyDown(e, path, index)}
          >
            <span className="truncate flex-grow py-2.5 font-medium">{fileName}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeFile(path);
              }}
              aria-label={`Close ${fileName}`}
              className="ml-2 opacity-0 group-hover:opacity-100 hover:bg-surface-hover rounded-md p-1 transition-opacity focus-visible:opacity-100 focus-visible:ring-1 focus-visible:ring-accent-intel/50 outline-none"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
