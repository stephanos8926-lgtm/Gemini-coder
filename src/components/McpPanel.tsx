import React, { useEffect, useState } from 'react';
import { Server, Activity, Wrench, RefreshCw } from 'lucide-react';
import { auth } from '../firebase';

interface McpServer {
  name: string;
  status: 'connected' | 'disconnected';
  command: string;
  tools: any[];
}

export const McpPanel: React.FC = () => {
  const [servers, setServers] = useState<McpServer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchServers = async () => {
    setLoading(true);
    setError(null);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      const res = await fetch('/api/mcp/servers', {
        headers: {
          'Authorization': `Bearer ${idToken}`
        }
      });
      if (!res.ok) throw new Error('Failed to fetch MCP servers');
      const data = await res.json();
      setServers(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServers();
  }, []);

  return (
    <div className="h-full flex flex-col bg-surface-base text-text-primary overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle shrink-0">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-text-primary">
          <Server className="w-4 h-4" />
          <span>MCP Servers</span>
        </div>
        <button 
          onClick={fetchServers}
          className="p-1 hover:bg-surface-accent rounded-md transition-colors text-text-subtle hover:text-text-primary"
          title="Refresh Servers"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-xs">
            {error}
          </div>
        )}

        {!loading && servers.length === 0 && !error && (
          <div className="text-center text-text-subtle text-sm py-8">
            No MCP servers configured.
          </div>
        )}

        {servers.map((server) => (
          <div key={server.name} className="bg-surface-card border border-border-subtle rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-border-subtle flex items-center justify-between bg-surface-accent/50">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-text-primary">{server.name}</span>
                <span className="text-xs text-text-subtle font-mono bg-surface-base px-2 py-0.5 rounded border border-border-subtle">
                  {server.command}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${server.status === 'connected' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                  <span className="text-xs text-text-subtle capitalize">{server.status}</span>
                </div>
                {server.status === 'disconnected' && (
                  <button 
                    onClick={async () => {
                      try {
                        const idToken = await auth.currentUser?.getIdToken();
                        await fetch('/api/mcp/connect', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${idToken}`
                          },
                          body: JSON.stringify({ serverName: server.name })
                        });
                        fetchServers();
                      } catch (e) {
                        console.error(e);
                      }
                    }}
                    className="text-xs px-2 py-1 bg-accent-intel hover:bg-accent-intel text-white rounded transition-colors"
                  >
                    Connect
                  </button>
                )}
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-text-subtle uppercase tracking-wider mb-3">
                <Wrench className="w-3 h-3" />
                <span>Available Tools ({server.tools.length})</span>
              </div>
              
              {server.tools.length > 0 ? (
                <div className="space-y-2">
                  {server.tools.map((tool, idx) => (
                    <div key={idx} className="bg-surface-base border border-border-subtle rounded p-2">
                      <div className="text-sm text-[#3794ff] font-mono mb-1">{tool.name}</div>
                      <div className="text-xs text-text-subtle leading-relaxed">{tool.description}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-text-subtle italic">
                  {server.status === 'connected' ? 'No tools exposed by this server.' : 'Connect to server to view tools.'}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
