import { useEffect, useRef } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Info, Copy, Download } from 'lucide-react';
import type { TerminalLog } from '../types';

interface TerminalProps {
  logs: TerminalLog[];
  isProcessing: boolean;
}

export default function Terminal({ logs, isProcessing }: TerminalProps) {
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  const getStatusIcon = (type: TerminalLog['type']) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />;
      case 'warning': return <AlertCircle className="w-3.5 h-3.5 text-yellow-400 shrink-0" />;
      case 'error': return <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />;
      case 'loading': return <Loader2 className="w-3.5 h-3.5 text-blue-400 animate-spin shrink-0" />;
      default: return <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />;
    }
  };

  const getTextColor = (type: TerminalLog['type']) => {
    switch (type) {
      case 'success': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      case 'loading': return 'text-blue-400';
      default: return 'text-cyan-400';
    }
  };

  const copyLogs = () => {
    const text = logs.map(l => `[${new Date(l.time).toLocaleTimeString()}] ${l.icon} ${l.message}`).join('\n');
    navigator.clipboard.writeText(text);
  };

  const downloadLogs = () => {
    const text = logs.map(l => `[${new Date(l.time).toLocaleTimeString()}] ${l.icon} ${l.message}`).join('\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'analysis-log.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col bg-black border border-gray-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-900/80 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-gray-400 text-xs font-mono ml-2">Analysis Terminal</span>
        </div>
        <div className="flex items-center gap-2">
          {logs.length > 0 && (
            <>
              <button onClick={copyLogs} className="p-1 text-gray-500 hover:text-gray-300 transition-colors" title="Copy logs">
                <Copy className="w-3.5 h-3.5" />
              </button>
              <button onClick={downloadLogs} className="p-1 text-gray-500 hover:text-gray-300 transition-colors" title="Download logs">
                <Download className="w-3.5 h-3.5" />
              </button>
            </>
          )}
          {isProcessing && (
            <div className="flex items-center gap-1.5 text-green-400 text-xs ml-2">
              <Loader2 className="w-3 h-3 animate-spin" />
              <span>Processing</span>
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <div ref={terminalRef} className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1.5">
        {logs.length === 0 ? (
          <div className="text-gray-600 space-y-2">
            <p>$ ContractGuard AI v1.0.0</p>
            <p>$ Ready to analyze contract...</p>
            <p className="text-cyan-400/50 mt-4 flex items-center gap-1">
              <span className="inline-block w-1.5 h-3.5 bg-cyan-400/50 animate-terminal-blink" />
              Upload a contract to begin
            </p>
          </div>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="flex items-start gap-2 terminal-line" style={{ animationDelay: `${index * 30}ms` }}>
              <span className="text-gray-600 shrink-0 w-[72px]">
                [{new Date(log.time).toLocaleTimeString('en-US', { hour12: false })}]
              </span>
              {getStatusIcon(log.type)}
              <span className={getTextColor(log.type)}>
                {log.icon} {log.message}
              </span>
            </div>
          ))
        )}

        {isProcessing && logs.length > 0 && (
          <div className="flex items-center gap-2 text-blue-400/60 pt-1">
            <span className="inline-block w-1.5 h-3.5 bg-blue-400/60 animate-terminal-blink" />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-2 bg-gray-900/50 border-t border-gray-800 flex items-center justify-between">
        <span className="text-[10px] text-gray-600 font-mono">
          {logs.length} log entries
        </span>
        {logs.length > 0 && !isProcessing && (
          <span className="text-[10px] text-green-400/60 font-mono">✓ Complete</span>
        )}
      </div>
    </div>
  );
}
