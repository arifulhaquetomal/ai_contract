import { useState } from 'react';
import { Copy, ChevronDown, ChevronRight, Clock, Zap, AlertCircle } from 'lucide-react';
import type { ApiCall, PerformanceData } from '../types';

interface DebugConsoleProps {
  apiCalls: ApiCall[];
  performance: PerformanceData | null;
  errors: string[];
}

type TabId = 'responses' | 'calls' | 'performance' | 'errors';

export default function DebugConsole({ apiCalls, performance, errors }: DebugConsoleProps) {
  const [activeTab, setActiveTab] = useState<TabId>('responses');
  const [expandedCalls, setExpandedCalls] = useState<number[]>([]);

  const toggleCall = (index: number) => {
    setExpandedCalls(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: 'responses', label: 'Responses' },
    { id: 'calls', label: 'API Calls' },
    { id: 'performance', label: 'Performance' },
    ...(errors.length > 0 ? [{ id: 'errors' as TabId, label: 'Errors', count: errors.length }] : []),
  ];

  return (
    <div className="h-full flex flex-col bg-black border border-gray-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center px-1 py-1 bg-gray-900/80 border-b border-gray-800 gap-0.5 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-gray-800 text-white'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab.label}
            {tab.count && (
              <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] bg-red-500/20 text-red-400">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto">
        {/* Responses Tab */}
        {activeTab === 'responses' && (
          <div className="p-3 space-y-2">
            {apiCalls.length === 0 ? (
              <p className="text-gray-600 text-xs text-center py-8 font-mono">
                No API calls yet. Start an analysis to see responses.
              </p>
            ) : (
              apiCalls.map((call, index) => (
                <div key={index} className="border border-gray-800 rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleCall(index)}
                    className="w-full flex items-center justify-between p-2.5 bg-gray-900/50 hover:bg-gray-900 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      {expandedCalls.includes(index) ? (
                        <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
                      )}
                      <span className="text-[10px] font-mono text-blue-400 uppercase">{call.method}</span>
                      <span className="text-xs font-mono text-cyan-400">{call.endpoint}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                        call.status === 200 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                      }`}>
                        {call.status}
                      </span>
                      <span className="text-[10px] text-gray-600 font-mono">{call.duration}ms</span>
                    </div>
                  </button>

                  {expandedCalls.includes(index) && (
                    <div className="p-3 space-y-3 bg-gray-950/50 border-t border-gray-800">
                      {call.request && (
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <h4 className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Request</h4>
                            <button onClick={() => copyText(JSON.stringify(call.request, null, 2))} className="text-gray-600 hover:text-gray-400 transition-colors">
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                          <pre className="text-[11px] text-green-400/80 bg-gray-900/80 p-3 rounded-lg overflow-x-auto font-mono leading-relaxed">
                            {JSON.stringify(call.request, null, 2)}
                          </pre>
                        </div>
                      )}
                      {call.response && (
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <h4 className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Response</h4>
                            <button onClick={() => copyText(JSON.stringify(call.response, null, 2))} className="text-gray-600 hover:text-gray-400 transition-colors">
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                          <pre className="text-[11px] text-cyan-400/80 bg-gray-900/80 p-3 rounded-lg overflow-x-auto font-mono leading-relaxed max-h-60 overflow-y-auto">
                            {JSON.stringify(call.response, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* API Calls Tab */}
        {activeTab === 'calls' && (
          <div className="p-3 space-y-1.5">
            {apiCalls.length === 0 ? (
              <p className="text-gray-600 text-xs text-center py-8 font-mono">Waiting for API calls...</p>
            ) : (
              apiCalls.map((call, index) => (
                <div key={index} className="flex items-center justify-between p-2.5 bg-gray-900/50 rounded-lg border border-gray-800/50">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] font-mono text-gray-600 w-4">{index + 1}.</span>
                    <span className="text-[10px] font-mono text-blue-400 uppercase font-semibold">{call.method}</span>
                    <span className="text-xs font-mono text-gray-300">{call.endpoint}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                      call.status === 200 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                      {call.status}
                    </span>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Clock className="w-3 h-3" />
                      <span className="text-[10px] font-mono">{call.duration}ms</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Performance Tab */}
        {activeTab === 'performance' && (
          <div className="p-3 space-y-3">
            {performance ? (
              <>
                <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-cyan-400" />
                    <h3 className="text-xs font-semibold text-gray-400">Total Processing Time</h3>
                  </div>
                  <p className="text-3xl font-bold text-cyan-400 font-mono">
                    {(performance.total / 1000).toFixed(2)}s
                  </p>
                </div>

                <div className="space-y-2">
                  {Object.entries(performance.breakdown).map(([key, value]) => (
                    <div key={key} className="bg-gray-900/50 p-3 rounded-lg border border-gray-800/50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-400 capitalize">{key.replace(/_/g, ' ')}</span>
                        <span className="text-xs font-mono text-cyan-400">{(value / 1000).toFixed(2)}s</span>
                      </div>
                      <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-700"
                          style={{ width: `${Math.min(100, (value / performance.total) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-gray-600 text-xs text-center py-8 font-mono">
                Performance data will appear after analysis completes.
              </p>
            )}
          </div>
        )}

        {/* Errors Tab */}
        {activeTab === 'errors' && (
          <div className="p-3 space-y-2">
            {errors.length === 0 ? (
              <div className="text-center py-8">
                <AlertCircle className="w-8 h-8 text-gray-700 mx-auto mb-2" />
                <p className="text-gray-600 text-xs font-mono">No errors</p>
              </div>
            ) : (
              errors.map((error, index) => (
                <div key={index} className="bg-red-500/5 border border-red-500/20 p-3 rounded-lg">
                  <pre className="text-xs text-red-400 font-mono overflow-x-auto">{error}</pre>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
