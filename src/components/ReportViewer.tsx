import { useState } from 'react';
import { AlertTriangle, Shield, CheckCircle2, FileText, BarChart3, Users, Calendar, DollarSign, Copy, ChevronDown, ChevronUp } from 'lucide-react';
import type { AnalysisResult } from '../types';

interface ReportViewerProps {
  result: AnalysisResult;
}

type TabId = 'summary' | 'risks' | 'data' | 'report';

export default function ReportViewer({ result }: ReportViewerProps) {
  const [activeTab, setActiveTab] = useState<TabId>('summary');
  const [expandedIssues, setExpandedIssues] = useState<number[]>([0]);

  const { contractData, riskAnalysis } = result;

  const toggleIssue = (i: number) => {
    setExpandedIssues(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  const riskColor = riskAnalysis.risk_level === 'High' ? 'text-red-400' : riskAnalysis.risk_level === 'Medium' ? 'text-orange-400' : 'text-green-400';
  const riskBg = riskAnalysis.risk_level === 'High' ? 'bg-red-500/10 border-red-500/20' : riskAnalysis.risk_level === 'Medium' ? 'bg-orange-500/10 border-orange-500/20' : 'bg-green-500/10 border-green-500/20';
  const riskGradient = riskAnalysis.risk_level === 'High' ? 'from-red-500 to-orange-500' : riskAnalysis.risk_level === 'Medium' ? 'from-orange-500 to-yellow-500' : 'from-green-500 to-emerald-500';

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'summary', label: 'Summary', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'risks', label: 'Risk Analysis', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'data', label: 'Extracted Data', icon: <FileText className="w-4 h-4" /> },
    { id: 'report', label: 'Full Report', icon: <Shield className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-800 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap border-b-2 ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* SUMMARY TAB */}
        {activeTab === 'summary' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Risk Score */}
              <div className={`rounded-xl p-6 border ${riskBg} text-center`}>
                <div className={`text-6xl font-bold ${riskColor} mb-1`}>
                  {riskAnalysis.risk_score}
                </div>
                <div className="text-gray-500 text-sm">/10 Risk Score</div>
                <div className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold ${riskBg} ${riskColor} border`}>
                  {riskAnalysis.risk_level.toUpperCase()} RISK
                </div>
              </div>

              {/* Risk Meter */}
              <div className="rounded-xl p-6 bg-gray-800/50 border border-gray-700/50">
                <h4 className="text-sm font-medium text-gray-400 mb-4">Risk Distribution</h4>
                <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full bg-gradient-to-r ${riskGradient} transition-all duration-1000`} style={{ width: `${riskAnalysis.risk_score * 10}%` }} />
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-gray-600">
                  <span>Low</span><span>Medium</span><span>High</span>
                </div>
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Critical Issues</span>
                    <span className="text-red-400 font-mono">{riskAnalysis.critical_issues.length}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Missing Protections</span>
                    <span className="text-yellow-400 font-mono">{riskAnalysis.missing_protections.length}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Unfavorable Terms</span>
                    <span className="text-orange-400 font-mono">{riskAnalysis.unfavorable_terms.length}</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="rounded-xl p-6 bg-gray-800/50 border border-gray-700/50">
                <h4 className="text-sm font-medium text-gray-400 mb-4">Quick Stats</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span className="text-xs text-gray-400">Parties:</span>
                    <span className="text-xs text-white font-medium">{contractData.parties.length}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    <span className="text-xs text-gray-400">Effective:</span>
                    <span className="text-xs text-white font-medium">{contractData.dates.effective_date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-green-400" />
                    <span className="text-xs text-gray-400">Payment:</span>
                    <span className="text-xs text-white font-medium">{contractData.payment.amount}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs text-gray-400">Positives:</span>
                    <span className="text-xs text-white font-medium">{riskAnalysis.positive_aspects.length}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="rounded-xl p-5 bg-gray-800/30 border border-gray-700/50">
              <h4 className="text-sm font-semibold text-white mb-2">Overall Assessment</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{riskAnalysis.summary}</p>
            </div>

            {/* Key Findings */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Key Findings</h4>
              <div className="grid gap-2">
                {riskAnalysis.critical_issues.slice(0, 3).map((issue, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/10">
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-sm text-white font-medium">{issue.issue}</span>
                      <p className="text-xs text-gray-500 mt-0.5">{issue.explanation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RISKS TAB */}
        {activeTab === 'risks' && (
          <div className="space-y-6">
            {/* Critical Issues */}
            <div>
              <h4 className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Critical Issues ({riskAnalysis.critical_issues.length})
              </h4>
              <div className="space-y-2">
                {riskAnalysis.critical_issues.map((issue, i) => (
                  <div key={i} className="border border-red-500/20 rounded-xl overflow-hidden bg-red-500/5">
                    <button onClick={() => toggleIssue(i)} className="w-full flex items-center justify-between p-4 text-left">
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          issue.severity === 'high' ? 'bg-red-500/20 text-red-400' :
                          issue.severity === 'medium' ? 'bg-orange-500/20 text-orange-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>{issue.severity}</span>
                        <span className="text-sm font-medium text-white">{issue.issue}</span>
                      </div>
                      {expandedIssues.includes(i) ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                    </button>
                    {expandedIssues.includes(i) && (
                      <div className="px-4 pb-4 space-y-3 border-t border-red-500/10 pt-3">
                        <div>
                          <span className="text-[10px] uppercase text-gray-500 font-semibold">Relevant Clause</span>
                          <p className="text-xs text-gray-400 italic mt-1">"{issue.clause}"</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase text-gray-500 font-semibold">Why This Is Risky</span>
                          <p className="text-xs text-gray-300 mt-1">{issue.explanation}</p>
                        </div>
                        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                          <span className="text-[10px] uppercase text-blue-400 font-semibold">💡 Recommendation</span>
                          <p className="text-xs text-blue-300 mt-1">{issue.recommendation}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Missing Protections */}
            <div>
              <h4 className="text-sm font-semibold text-yellow-400 mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Missing Protections ({riskAnalysis.missing_protections.length})
              </h4>
              <div className="space-y-2">
                {riskAnalysis.missing_protections.map((prot, i) => (
                  <div key={i} className="border border-yellow-500/20 rounded-xl p-4 bg-yellow-500/5">
                    <h5 className="text-sm font-medium text-white mb-1">{prot.protection}</h5>
                    <p className="text-xs text-gray-400 mb-2">{prot.importance}</p>
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-2.5">
                      <p className="text-xs text-blue-300">💡 {prot.recommendation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Unfavorable Terms */}
            <div>
              <h4 className="text-sm font-semibold text-orange-400 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Unfavorable Terms ({riskAnalysis.unfavorable_terms.length})
              </h4>
              <div className="space-y-2">
                {riskAnalysis.unfavorable_terms.map((term, i) => (
                  <div key={i} className="border border-orange-500/20 rounded-xl p-4 bg-orange-500/5">
                    <h5 className="text-sm font-medium text-white mb-1">{term.term}</h5>
                    <p className="text-xs text-gray-400 mb-2">{term.why_unfavorable}</p>
                    <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-2.5">
                      <p className="text-xs text-green-300">🤝 Negotiation tip: {term.negotiation_tip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Positive Aspects */}
            <div>
              <h4 className="text-sm font-semibold text-green-400 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Positive Aspects ({riskAnalysis.positive_aspects.length})
              </h4>
              <div className="grid gap-2">
                {riskAnalysis.positive_aspects.map((aspect, i) => (
                  <div key={i} className="flex items-center gap-2.5 p-3 rounded-lg bg-green-500/5 border border-green-500/10">
                    <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                    <span className="text-sm text-gray-300">{aspect}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* EXTRACTED DATA TAB */}
        {activeTab === 'data' && (
          <div className="space-y-6">
            {/* Parties */}
            <div className="rounded-xl border border-gray-800 overflow-hidden">
              <div className="px-4 py-3 bg-gray-800/50 border-b border-gray-800 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400" />
                <h4 className="text-sm font-semibold text-white">Parties</h4>
              </div>
              <div className="divide-y divide-gray-800">
                {contractData.parties.map((party, i) => (
                  <div key={i} className="p-4 grid grid-cols-3 gap-4 text-sm">
                    <div><span className="text-gray-500 text-xs block">Name</span><span className="text-white">{party.name}</span></div>
                    <div><span className="text-gray-500 text-xs block">Role</span><span className="text-white">{party.role}</span></div>
                    <div><span className="text-gray-500 text-xs block">Address</span><span className="text-gray-400 text-xs">{party.address}</span></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dates */}
            <div className="rounded-xl border border-gray-800 overflow-hidden">
              <div className="px-4 py-3 bg-gray-800/50 border-b border-gray-800 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-400" />
                <h4 className="text-sm font-semibold text-white">Key Dates</h4>
              </div>
              <div className="p-4 grid grid-cols-3 gap-4 text-sm">
                <div><span className="text-gray-500 text-xs block">Effective</span><span className="text-white">{contractData.dates.effective_date}</span></div>
                <div><span className="text-gray-500 text-xs block">Expiration</span><span className="text-white">{contractData.dates.expiration_date}</span></div>
                <div><span className="text-gray-500 text-xs block">Notice Period</span><span className="text-white">{contractData.dates.notice_period}</span></div>
              </div>
            </div>

            {/* Payment */}
            <div className="rounded-xl border border-gray-800 overflow-hidden">
              <div className="px-4 py-3 bg-gray-800/50 border-b border-gray-800 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-400" />
                <h4 className="text-sm font-semibold text-white">Payment Terms</h4>
              </div>
              <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div><span className="text-gray-500 text-xs block">Amount</span><span className="text-white">{contractData.payment.amount}</span></div>
                <div><span className="text-gray-500 text-xs block">Schedule</span><span className="text-white">{contractData.payment.schedule}</span></div>
                <div><span className="text-gray-500 text-xs block">Method</span><span className="text-white">{contractData.payment.method}</span></div>
                <div><span className="text-gray-500 text-xs block">Currency</span><span className="text-white">{contractData.payment.currency}</span></div>
              </div>
            </div>

            {/* Obligations */}
            <div className="rounded-xl border border-gray-800 overflow-hidden">
              <div className="px-4 py-3 bg-gray-800/50 border-b border-gray-800">
                <h4 className="text-sm font-semibold text-white">Obligations</h4>
              </div>
              <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-800">
                <div className="p-4">
                  <h5 className="text-xs text-gray-500 font-semibold mb-2 uppercase">{contractData.parties[0]?.name || 'Party A'}</h5>
                  <ul className="space-y-1.5">
                    {contractData.obligations.party_a.map((o, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="text-blue-400 mt-0.5">•</span>{o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4">
                  <h5 className="text-xs text-gray-500 font-semibold mb-2 uppercase">{contractData.parties[1]?.name || 'Party B'}</h5>
                  <ul className="space-y-1.5">
                    {contractData.obligations.party_b.map((o, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="text-purple-400 mt-0.5">•</span>{o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Export JSON */}
            <div className="flex justify-end">
              <button
                onClick={() => navigator.clipboard.writeText(JSON.stringify(contractData, null, 2))}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-sm transition-colors border border-gray-700"
              >
                <Copy className="w-4 h-4" />
                Copy as JSON
              </button>
            </div>
          </div>
        )}

        {/* FULL REPORT TAB */}
        {activeTab === 'report' && (
          <div className="space-y-6">
            {/* Report Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">Contract Analysis Report</h2>
              <p className="text-blue-200 text-sm">Generated by ContractGuard AI</p>
              <p className="text-blue-300 text-xs mt-1">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>

            {/* Risk Score Banner */}
            <div className={`rounded-xl p-6 border ${riskBg} text-center`}>
              <div className={`text-5xl font-bold ${riskColor} mb-1`}>{riskAnalysis.risk_score}/10</div>
              <div className={`text-sm font-semibold ${riskColor}`}>{riskAnalysis.risk_level} Risk</div>
              <p className="text-sm text-gray-400 mt-3 max-w-2xl mx-auto">{riskAnalysis.summary}</p>
            </div>

            {/* Parties Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Field</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50">
                  {contractData.parties.map((p, i) => (
                    <tr key={i}><td className="py-3 px-4 text-gray-400">Party {i + 1}</td><td className="py-3 px-4 text-white">{p.name} ({p.role})</td></tr>
                  ))}
                  <tr><td className="py-3 px-4 text-gray-400">Effective Date</td><td className="py-3 px-4 text-white">{contractData.dates.effective_date}</td></tr>
                  <tr><td className="py-3 px-4 text-gray-400">Expiration</td><td className="py-3 px-4 text-white">{contractData.dates.expiration_date}</td></tr>
                  <tr><td className="py-3 px-4 text-gray-400">Payment</td><td className="py-3 px-4 text-white">{contractData.payment.amount} - {contractData.payment.schedule}</td></tr>
                </tbody>
              </table>
            </div>

            {/* Issues Summary */}
            {riskAnalysis.critical_issues.map((issue, i) => (
              <div key={i} className="border-l-4 border-red-500 bg-red-500/5 rounded-r-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <h5 className="text-sm font-semibold text-white">{issue.issue}</h5>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    issue.severity === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                  }`}>{issue.severity}</span>
                </div>
                <p className="text-xs text-gray-400">{issue.explanation}</p>
                <p className="text-xs text-blue-400 mt-2">💡 {issue.recommendation}</p>
              </div>
            ))}

            {/* Disclaimer */}
            <div className="bg-gray-800/30 rounded-xl p-4 text-center border border-gray-800">
              <p className="text-xs text-gray-500">
                <strong>Disclaimer:</strong> This analysis is for informational purposes only and does not constitute legal advice.
                Please consult with a licensed attorney for specific legal guidance.
              </p>
              <p className="text-xs text-gray-600 mt-2">Generated by <strong className="text-gray-500">ContractGuard AI</strong></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
