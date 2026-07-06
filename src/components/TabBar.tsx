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
      const nextTab = document.querySelectorAll<HTMLElement>('[role="tab"]')[index + 1];
      nextTab?.focus();
    } else if (e.key === 'ArrowLeft') {
      const prevTab = document.querySelectorAll<HTMLElement>('[role="tab"]')[index - 1];
      prevTab?.focus();
    }
  };

  return (
    <div role="tablist" className="flex bg-surface-card h-10 border-b border-border-subtle overflow-x-auto no-scrollbar scroll-smooth">
      {RW_openFiles.map((path, index) => {
        const fileName = path.split('/').pop() || path;
        const isActive = RW_activeFile === path;
        
        return (
          <div
            key={path}
            role="tab"
            aria-selected={isActive}
            aria-label={`Select ${fileName} tab`}
            tabIndex={0}
            onKeyDown={(e) => handleKeyDown(e, path, index)}
            className={`group flex items-center min-w-[140px] max-w-[240px] border-r border-border-subtle px-4 cursor-pointer text-[13px] relative transition-all duration-200 focus-visible:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-accent-intel/50
              ${isActive ? 'bg-surface-base text-text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-accent-primary' : 'bg-surface-card text-text-subtle hover:bg-surface-hover'}`}
            onClick={() => setActiveFile(path)}
          >
            <span className="truncate flex-grow py-2.5 font-medium">{fileName}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeFile(path);
              }}
              aria-label={`Close ${fileName} tab`}
              className="ml-2 opacity-0 group-hover:opacity-100 hover:bg-surface-hover rounded-md p-1 transition-opacity focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-intel/50"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
