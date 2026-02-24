import { useState, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Upload, File, X, ArrowLeft, Loader2, CheckCircle2,
  AlertTriangle, ChevronDown
} from 'lucide-react';
import Terminal from '../components/Terminal';
import DebugConsole from '../components/DebugConsole';
import ReportViewer from '../components/ReportViewer';
import { performAnalysis } from '../lib/analysis';
import type { TerminalLog, ApiCall, PerformanceData, AnalysisResult } from '../types';

type Status = 'idle' | 'analyzing' | 'complete' | 'error';

const CONTRACT_TYPES = [
  'Employment Agreement',
  'Vendor Contract',
  'NDA',
  'Service Agreement',
  'Freelance Contract',
  'Lease Agreement',
  'Other',
];

export default function AnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [email, setEmail] = useState('');
  const [contractType, setContractType] = useState(CONTRACT_TYPES[0]);
  const [status, setStatus] = useState<Status>('idle');
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<TerminalLog[]>([]);
  const [apiCalls, setApiCalls] = useState<ApiCall[]>([]);
  const [performance, setPerformance] = useState<PerformanceData | null>(null);
  const [errors] = useState<string[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((f: File) => {
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(f.type) && !f.name.match(/\.(pdf|jpg|jpeg|png)$/i)) {
      alert('Please upload a PDF or image file.');
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      alert('File too large. Maximum 10MB.');
      return;
    }
    setFile(f);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const handleAnalyze = async () => {
    if (!file || !email) return;
    setStatus('analyzing');
    setProgress(0);
    setLogs([]);
    setApiCalls([]);
    setResult(null);
    setShowResults(false);

    try {
      const analysisResult = await performAnalysis(
        file,
        email,
        contractType,
        (log) => setLogs(prev => [...prev, log]),
        (call) => setApiCalls(prev => [...prev, call]),
        (p) => setProgress(p),
      );

      setResult(analysisResult);
      // Simplify performance breakdown for real values
      setPerformance({
        total: analysisResult.processingTime,
        breakdown: {
          analysis: analysisResult.processingTime,
        },
      });
      setStatus('complete');
      setTimeout(() => setShowResults(true), 500);
    } catch (err: any) {
      console.error(err);
      setStatus('error');
    }
  };

  const reset = () => {
    setFile(null);
    setEmail('');
    setStatus('idle');
    setProgress(0);
    setLogs([]);
    setApiCalls([]);
    setResult(null);
    setPerformance(null);
    setShowResults(false);
  };

  const riskColor = result?.riskAnalysis.risk_level === 'High'
    ? 'text-red-400'
    : result?.riskAnalysis.risk_level === 'Medium'
      ? 'text-orange-400'
      : 'text-green-400';

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-gray-800 bg-gray-950/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 lg:px-6 py-3">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-gray-500 hover:text-gray-300 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-400" />
              <span className="font-semibold text-white hidden sm:inline">ContractGuard AI</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${status === 'idle' ? 'bg-gray-500' :
                  status === 'analyzing' ? 'bg-blue-400 animate-pulse' :
                    status === 'complete' ? 'bg-green-400' :
                      'bg-red-400'
                }`} />
              <span className="text-xs text-gray-400 hidden sm:inline">
                {status === 'idle' ? 'Ready' :
                  status === 'analyzing' ? 'Analyzing...' :
                    status === 'complete' ? 'Complete' :
                      'Error'}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {status !== 'idle' && (
          <div className="h-0.5 bg-gray-900">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Panel */}
        <div className="w-full lg:w-80 xl:w-96 border-b lg:border-b-0 lg:border-r border-gray-800 overflow-y-auto bg-gray-900/30 p-4 lg:p-5 space-y-5">
          {status === 'idle' || status === 'analyzing' ? (
            <>
              {/* Upload Zone */}
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">
                  Contract File
                </label>
                {file ? (
                  <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                          <File className="w-5 h-5 text-blue-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-200 truncate">{file.name}</p>
                          <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      {status === 'idle' && (
                        <button onClick={() => setFile(null)} className="text-gray-500 hover:text-red-400 transition-colors p-1">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${isDragging
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-gray-700/50 hover:border-gray-600 bg-gray-800/30'
                      }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                    />
                    <Upload className={`w-8 h-8 mx-auto mb-3 ${isDragging ? 'text-blue-400' : 'text-gray-500'}`} />
                    <p className="text-sm text-gray-400 font-medium mb-1">
                      {isDragging ? 'Drop your contract here' : 'Drag & drop your contract'}
                    </p>
                    <p className="text-xs text-gray-600">or click to browse</p>
                    <p className="text-[10px] text-gray-700 mt-3">PDF, JPG, PNG • Max 10MB</p>
                  </div>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">
                  Email for Report
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  disabled={status === 'analyzing'}
                  className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700/50 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 disabled:opacity-50 transition-colors"
                />
                <p className="text-[10px] text-gray-600 mt-1.5">We'll send the full analysis report</p>
              </div>

              {/* Contract Type */}
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">
                  Contract Type
                </label>
                <div className="relative">
                  <select
                    value={contractType}
                    onChange={(e) => setContractType(e.target.value)}
                    disabled={status === 'analyzing'}
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700/50 rounded-lg text-sm text-white appearance-none focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 disabled:opacity-50 transition-colors"
                  >
                    {CONTRACT_TYPES.map(t => (
                      <option key={t} value={t} className="bg-gray-900">{t}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>

              {/* Action */}
              <button
                onClick={handleAnalyze}
                disabled={!file || !email || status === 'analyzing'}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold rounded-xl text-sm transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
              >
                {status === 'analyzing' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4" />
                    Analyze Contract
                  </>
                )}
              </button>
            </>
          ) : (
            /* Results Summary Panel */
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                {/* File Info */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <File className="w-5 h-5 text-blue-400" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-200 truncate">{file?.name}</p>
                      <p className="text-xs text-gray-500">{contractType}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Processing time</span>
                    <span className="text-cyan-400 font-mono">
                      {result ? `${(result.processingTime / 1000).toFixed(1)}s` : '—'}
                    </span>
                  </div>
                </div>

                {/* Risk Score */}
                {result && (
                  <div className="text-center py-4">
                    <div className={`text-7xl font-bold ${riskColor} mb-1`}>
                      {result.riskAnalysis.risk_score}
                    </div>
                    <div className="text-gray-500 text-sm">/10 Risk Score</div>
                    <div className={`inline-block mt-3 px-4 py-1.5 rounded-full text-xs font-bold border ${result.riskAnalysis.risk_level === 'High'
                        ? 'bg-red-500/10 text-red-400 border-red-500/20'
                        : result.riskAnalysis.risk_level === 'Medium'
                          ? 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                          : 'bg-green-500/10 text-green-400 border-green-500/20'
                      }`}>
                      {result.riskAnalysis.risk_level.toUpperCase()} RISK
                    </div>
                  </div>
                )}

                {/* Top Issues */}
                {result && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Top Issues</h4>
                    {result.riskAnalysis.critical_issues.slice(0, 3).map((issue, i) => (
                      <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-red-500/5 border border-red-500/10">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-300">{issue.issue}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* View Full Report */}
                <button
                  onClick={() => setShowResults(!showResults)}
                  className="w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium rounded-xl text-sm transition-colors border border-gray-700"
                >
                  {showResults ? 'Hide Full Report' : 'View Full Report'}
                </button>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={reset}
                    className="flex-1 py-2.5 bg-gray-800/50 hover:bg-gray-800 text-gray-400 rounded-lg text-xs transition-colors border border-gray-700/50"
                  >
                    Analyze Another
                  </button>
                </div>

                {status === 'complete' && (
                  <div className="flex items-center gap-2 text-green-400 text-xs justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Analysis complete</span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Center + Right Panels */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Terminal + Debug Row */}
          <div className="flex-1 flex flex-col lg:flex-row min-h-0">
            {/* Terminal - Center */}
            <div className="flex-1 p-3 lg:p-4 min-h-[300px] lg:min-h-0">
              <Terminal logs={logs} isProcessing={status === 'analyzing'} />
            </div>

            {/* Debug Console - Right */}
            <div className="w-full lg:w-80 xl:w-96 border-t lg:border-t-0 lg:border-l border-gray-800 p-3 lg:p-4 min-h-[250px] lg:min-h-0">
              <DebugConsole apiCalls={apiCalls} performance={performance} errors={errors} />
            </div>
          </div>

          {/* Bottom - Results Viewer */}
          <AnimatePresence>
            {showResults && result && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-t border-gray-800 overflow-hidden"
              >
                <div className="p-4 lg:p-6 max-h-[60vh] overflow-y-auto">
                  <ReportViewer result={result} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
