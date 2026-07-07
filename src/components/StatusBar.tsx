import React from 'react';
import { Terminal, ShieldCheck, Cpu } from 'lucide-react';
import { APP_VERSION } from '../constants/version';

interface StatusBarProps {
  isTerminalVisible: boolean;
  onToggleTerminal: () => void;
  workspace: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ isTerminalVisible, onToggleTerminal, workspace }) => {
  return (
    <div className="h-6 w-full bg-accent-intel text-white flex items-center justify-between px-3 text-[10px] sm:text-[11px] font-medium select-none z-50">
      <div className="flex items-center gap-4">
        <div
          className="flex items-center gap-1.5 opacity-90"
          aria-label="App Version"
        >
          <ShieldCheck className="w-3 h-3" aria-hidden="true" />
          <span>v{APP_VERSION}</span>
        </div>
        <div
          className="flex items-center gap-1.5 opacity-90"
          aria-label="System Status"
        >
          <Cpu className="w-3 h-3" aria-hidden="true" />
          <span>System Healthy</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleTerminal}
          aria-label="Toggle Terminal"
          aria-pressed={isTerminalVisible}
          className={`flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/50 rounded px-1 -mx-1 ${isTerminalVisible ? 'text-white' : 'text-white/70 hover:text-white'}`}
        >
          <Terminal className="w-3 h-3" aria-hidden="true" />
          <span>Terminal: {isTerminalVisible ? 'Active' : 'Hidden'}</span>
        </button>
        <div className="opacity-90 uppercase tracking-wider">
          Workspace: {workspace || 'None'}
        </div>
      </div>
    </div>
  );
};
