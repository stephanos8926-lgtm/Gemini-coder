import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Trash2, AlertCircle, CheckCircle2, Loader2, ChevronRight, Command, Sparkles } from 'lucide-react';
import { ToolResultRenderer } from './panels/tools/ToolResultRenderer';
import { motion, AnimatePresence } from 'motion/react';
import { filesystemService } from '../lib/filesystemService';
import { chatService } from '../lib/chatService';

interface ToolResult {
  id: string;
  command: string;
  stdout: string;
  stderr: string;
  success: boolean;
  timestamp: number;
}

export function ToolsPanel() {
  const [command, setCommand] = useState('');
  const [results, setResults] = useState<ToolResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [results, isRunning]);

  const runCommand = async (cmd: string) => {
    if (!cmd.trim() || isRunning) return;
    
    // Log terminal state
    console.log('Terminal State:', {
      dimensions: scrollRef.current ? { width: scrollRef.current.clientWidth, height: scrollRef.current.clientHeight } : 'unknown',
      isRunning,
      command: cmd,
      timestamp: new Date().toISOString()
    });
    
    setIsRunning(true);
    const newResult: ToolResult = {
      id: Math.random().toString(36).substring(2, 11),
      command: cmd,
      stdout: '',
      stderr: '',
      success: false,
      timestamp: Date.now()
    };

    try {
      const response = await filesystemService.runTool(cmd);
      setResults(prev => [...prev, { ...newResult, ...response }]);
    } catch (error: any) {
      setResults(prev => [...prev, { ...newResult, stderr: String(error), success: false }]);
    } finally {
      setIsRunning(false);
      setCommand('');
    }
  };

  const clearHistory = () => setResults([]);

  const analyzeError = async (res: ToolResult) => {
    const errorText = `${res.stdout}\n${res.stderr}`;
    chatService.sendMessage({
      type: 'fix_request',
      content: `I encountered an error while running "${res.command}". Can you analyze this log and suggest a fix?\n\n\`\`\`\n${errorText}\n\`\`\``
    });
  };

  const commonTools = [
    { name: 'Lint', cmd: 'npm run lint' },
    { name: 'Test', cmd: 'npm test' },
    { name: 'List', cmd: 'ls -R' },
    { name: 'Check', cmd: 'npx tsc --noEmit' }
  ];

  return (
    <div className="flex flex-col h-full bg-surface-base border-t border-border-subtle">
      <div className="flex items-center justify-between px-4 py-2 bg-surface-card border-b border-border-subtle">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-accent-intel" />
          <span className="text-xs font-bold text-text-primary uppercase tracking-wider">Tools & Terminal</span>
        </div>
        <div className="flex items-center gap-2">
          {commonTools.map(tool => (
            <button
              key={tool.name}
              onClick={() => runCommand(tool.cmd)}
              disabled={isRunning}
              className="px-2 py-1 text-[10px] font-bold bg-border-subtle text-text-primary hover:bg-surface-accent hover:text-white rounded transition-colors disabled:opacity-50"
            >
              {tool.name}
            </button>
          ))}
          <div className="w-px h-4 bg-border-subtle mx-1" />
          <button
            onClick={clearHistory}
            className="p-1 text-text-subtle hover:text-white hover:bg-border-subtle rounded transition-colors"
            title="Clear Output"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm custom-scrollbar bg-[#000000]/20"
      >
        {results.length === 0 && !isRunning && (
          <div className="flex flex-col items-center justify-center h-full text-text-subtle opacity-50 space-y-2">
            <Command className="w-8 h-8" />
            <p className="text-xs">Run a tool or command to see output</p>
          </div>
        )}
        
        <div className="space-y-6">
          {results.map((res) => (
            <div key={res.id} className="space-y-2 group">
              <div className="flex items-center gap-2 text-xs">
                <ChevronRight className="w-3 h-3 text-accent-intel" />
                <span className="text-accent-intel font-bold">$ {res.command}</span>
                <span className="text-text-subtle text-[10px] ml-auto">
                  {new Date(res.timestamp).toLocaleTimeString()}
                </span>
              </div>
              
              {res.stdout || res.stderr ? (
                <ToolResultRenderer 
                  stdout={res.stdout} 
                  stderr={res.stderr}
                  success={res.success} 
                />
              ) : null}

              <div className="flex items-center gap-2 pl-5">
                {res.success ? (
                  <div className="flex items-center gap-1 text-[10px] text-green-500 font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    COMPLETED SUCCESSFULLY
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-[10px] text-red-500 font-bold">
                      <AlertCircle className="w-3 h-3" />
                      FAILED
                    </div>
                    <button
                      onClick={() => analyzeError(res)}
                      className="flex items-center gap-1.5 px-2 py-0.5 bg-accent-intel/20 text-accent-intel hover:bg-accent-intel/30 rounded text-[10px] font-bold transition-all border border-accent-intel/30"
                    >
                      <Sparkles className="w-3 h-3" />
                      AI FIX
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isRunning && (
            <div className="flex items-center gap-2 text-xs text-accent-intel animate-pulse">
              <Loader2 className="w-3 h-3 animate-spin" />
              <span>Running command...</span>
            </div>
          )}
        </div>
      </div>

      <div className="p-3 bg-surface-card border-t border-border-subtle">
        <div className="relative flex items-center">
          <span className="absolute left-3 text-accent-intel font-bold">$</span>
          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && runCommand(command)}
            placeholder="Type a command (e.g. ls, npm test, grep...)"
            className="w-full bg-surface-base border border-border-subtle rounded-lg pl-8 pr-4 py-2 text-sm text-white focus:outline-none focus:border-accent-intel transition-all font-mono"
          />
        </div>
      </div>
    </div>
  );
}
