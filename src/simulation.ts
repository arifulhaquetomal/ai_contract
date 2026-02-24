import type { TerminalLog, ApiCall, ContractData, RiskAnalysis, AnalysisResult } from './types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const now = () => new Date().toISOString();

// Sample contract data for different types
const sampleContractData: Record<string, ContractData> = {
  'Employment Agreement': {
    parties: [
      { name: 'Acme Corporation', role: 'Employer', address: '123 Business Ave, San Francisco, CA 94102' },
      { name: 'Jane Smith', role: 'Employee', address: '456 Residential St, Oakland, CA 94601' },
    ],
    dates: { effective_date: 'January 1, 2024', expiration_date: 'December 31, 2026', notice_period: '30 days' },
    payment: { amount: '$120,000/year', schedule: 'Bi-weekly', method: 'Direct Deposit', currency: 'USD' },
    obligations: {
      party_a: ['Provide compensation', 'Maintain safe workplace', 'Provide benefits package', 'Annual performance review'],
      party_b: ['Perform assigned duties', 'Maintain confidentiality', 'Non-compete for 2 years', 'Report to VP of Engineering'],
    },
    termination: { conditions: ['At-will with 30 days notice', 'Immediate for cause', 'Mutual agreement'], notice_required: '30 days', penalties: 'Forfeiture of unvested equity' },
    liability: { limitation: 'None specified - RISK', indemnification: 'Employee indemnifies employer broadly', insurance: 'D&O coverage provided' },
    other_clauses: { confidentiality: '3-year post-employment NDA', non_compete: '2-year non-compete within 50-mile radius', governing_law: 'State of California' },
  },
  default: {
    parties: [
      { name: 'TechStart Inc.', role: 'Service Provider', address: '789 Innovation Blvd, Austin, TX 78701' },
      { name: 'GlobalCorp Ltd.', role: 'Client', address: '321 Corporate Plaza, New York, NY 10001' },
    ],
    dates: { effective_date: 'March 15, 2024', expiration_date: 'March 14, 2025', notice_period: '60 days' },
    payment: { amount: '$50,000', schedule: 'Monthly installments', method: 'Wire Transfer', currency: 'USD' },
    obligations: {
      party_a: ['Deliver software platform', 'Provide technical support', 'Monthly status reports', 'Bug fixes within 48 hours'],
      party_b: ['Timely payments', 'Provide access to systems', 'Designate project manager', 'Approve deliverables within 10 days'],
    },
    termination: { conditions: ['30-day written notice', 'Material breach with 15-day cure', 'Bankruptcy/insolvency'], notice_required: '30 days', penalties: 'Pro-rated refund of prepaid fees' },
    liability: { limitation: 'Limited to contract value', indemnification: 'Mutual indemnification', insurance: 'Professional liability required' },
    other_clauses: { confidentiality: 'Perpetual for trade secrets, 5 years for other info', non_compete: 'None', governing_law: 'State of Delaware' },
  },
};

const sampleRiskAnalyses: Record<string, RiskAnalysis> = {
  'Employment Agreement': {
    risk_score: 7,
    risk_level: 'High',
    critical_issues: [
      { issue: 'Unlimited Liability Exposure', severity: 'high', clause: 'Section 8.2 - No cap on employee liability', explanation: 'The contract does not limit the employee\'s financial liability, exposing them to potentially unlimited damages.', recommendation: 'Negotiate a liability cap equal to 12 months of compensation.' },
      { issue: 'Overly Broad Non-Compete', severity: 'high', clause: 'Section 12.1 - 2-year non-compete within 50-mile radius', explanation: 'The non-compete clause is excessively restrictive both in duration and geographic scope, potentially limiting career options.', recommendation: 'Negotiate to reduce to 12 months and limit to direct competitors only.' },
      { issue: 'Unilateral IP Assignment', severity: 'medium', clause: 'Section 9.3 - All work product assigned to employer', explanation: 'All intellectual property, including potentially personal projects, is assigned to the employer without exception.', recommendation: 'Add carve-out for personal projects created on own time with own resources.' },
    ],
    missing_protections: [
      { protection: 'Severance Package', importance: 'No severance terms defined for termination without cause', recommendation: 'Include minimum 3-month severance for termination without cause.' },
      { protection: 'Remote Work Policy', importance: 'No provisions for remote or hybrid work arrangements', recommendation: 'Add flexible work arrangement clause with defined expectations.' },
      { protection: 'Equity Acceleration', importance: 'No acceleration of vesting on involuntary termination', recommendation: 'Negotiate single-trigger acceleration for change of control events.' },
    ],
    unfavorable_terms: [
      { term: 'At-Will Employment with Broad Cause Definition', why_unfavorable: '"Cause" is defined broadly to include subjective performance assessments', negotiation_tip: 'Request objective criteria for cause determination and a cure period.' },
      { term: 'Mandatory Arbitration', why_unfavorable: 'Waives right to jury trial and class action participation', negotiation_tip: 'Negotiate for exceptions covering discrimination and wage claims.' },
    ],
    positive_aspects: [
      'Competitive base salary with annual review provision',
      'Comprehensive benefits package including health, dental, and vision',
      'Professional development budget of $5,000/year',
      'Clear reporting structure and defined responsibilities',
      'D&O insurance coverage provided',
    ],
    summary: 'This employment agreement contains several high-risk provisions that significantly favor the employer. The unlimited liability exposure and overly broad non-compete clause are the most concerning issues. While compensation and benefits are competitive, the lack of severance protection and broad IP assignment require careful negotiation before signing.',
  },
  default: {
    risk_score: 5,
    risk_level: 'Medium',
    critical_issues: [
      { issue: 'Vague Deliverable Specifications', severity: 'medium', clause: 'Section 3.1 - Deliverables described in general terms', explanation: 'The scope of work lacks specific acceptance criteria, which could lead to disputes about completion.', recommendation: 'Add detailed acceptance criteria and testing procedures for each deliverable.' },
      { issue: 'Asymmetric Termination Rights', severity: 'medium', clause: 'Section 11.2 - Client may terminate for convenience', explanation: 'Only the client has the right to terminate for convenience; the service provider can only terminate for cause.', recommendation: 'Negotiate mutual termination for convenience with appropriate notice periods.' },
      { issue: 'Unclear Payment Terms on Termination', severity: 'high', clause: 'Section 7.4 - Payment upon termination', explanation: 'Contract is silent on payment for work completed but not yet invoiced at termination.', recommendation: 'Add clause ensuring payment for all work completed through termination date.' },
    ],
    missing_protections: [
      { protection: 'Force Majeure Clause', importance: 'No protection for events beyond either party\'s control', recommendation: 'Include standard force majeure clause covering natural disasters, pandemics, etc.' },
      { protection: 'Dispute Resolution Escalation', importance: 'No structured process before litigation', recommendation: 'Add mediation/arbitration steps before litigation.' },
    ],
    unfavorable_terms: [
      { term: 'Unlimited Warranty Period', why_unfavorable: 'No time limit on warranty claims for delivered software', negotiation_tip: 'Limit warranty period to 90 days after acceptance.' },
      { term: 'Broad Indemnification Scope', why_unfavorable: 'Service provider indemnifies against claims arising from use of deliverables', negotiation_tip: 'Limit indemnification to claims of IP infringement and gross negligence.' },
    ],
    positive_aspects: [
      'Clear payment schedule with defined milestones',
      'Mutual confidentiality obligations',
      'Reasonable liability cap tied to contract value',
      'Well-defined change order process',
    ],
    summary: 'This service agreement presents moderate risk with some areas requiring attention. The vague deliverables and asymmetric termination rights are the primary concerns. Payment protections on termination should be clarified. Overall, the contract provides a reasonable framework but would benefit from more specific terms in key areas.',
  },
};

export async function simulateAnalysis(
  file: File,
  _email: string,
  contractType: string,
  onLog: (log: TerminalLog) => void,
  onApiCall: (call: ApiCall) => void,
  onProgress: (progress: number) => void,
): Promise<AnalysisResult> {
  const startTime = Date.now();
  const wordCount = 1847 + Math.floor(Math.random() * 2000);
  const contractKey = contractType in sampleContractData ? contractType : 'default';

  // Step 1: Upload
  onLog({ time: now(), icon: '📄', message: `Contract uploaded: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`, type: 'info' });
  onProgress(5);
  await delay(800);

  onLog({ time: now(), icon: '🔐', message: 'Validating file integrity...', type: 'loading' });
  await delay(600);
  onLog({ time: now(), icon: '✅', message: `File validated: ${file.type || 'application/pdf'}`, type: 'success' });
  onProgress(10);

  onApiCall({
    endpoint: '/api/upload', method: 'POST', duration: 234, status: 200,
    request: { filename: file.name, size: file.size, type: file.type || 'application/pdf' },
    response: { success: true, filePath: `contracts/${Date.now()}-${file.name}`, analysisId: crypto.randomUUID() },
  });

  await delay(500);

  // Step 2: OCR / Text Extraction
  onLog({ time: now(), icon: '🔍', message: 'Extracting text with Gemini Vision API...', type: 'loading' });
  onProgress(20);
  await delay(2200);

  onLog({ time: now(), icon: '📝', message: 'Processing document pages...', type: 'info' });
  await delay(1000);
  onLog({ time: now(), icon: '✅', message: `Text extraction complete (${wordCount.toLocaleString()} words)`, type: 'success' });
  onProgress(35);

  onApiCall({
    endpoint: '/api/extract-text', method: 'POST', duration: 3241, status: 200,
    request: { model: 'gemini-1.5-flash', prompt: 'Extract ALL text from this legal contract document...', mimeType: file.type || 'application/pdf' },
    response: { success: true, wordCount, confidence: 0.97, pages: Math.ceil(wordCount / 350) },
  });

  await delay(400);

  // Step 3: Contract Structure Analysis
  onLog({ time: now(), icon: '🤖', message: 'Analyzing contract structure with Groq Llama 3.3...', type: 'loading' });
  onProgress(40);
  await delay(1800);

  const contractData = sampleContractData[contractKey];

  onLog({ time: now(), icon: '✅', message: `Identified: ${contractType || 'Service Agreement'}`, type: 'success' });
  await delay(300);
  onLog({ time: now(), icon: '👥', message: `Parties detected: ${contractData.parties.length}`, type: 'info' });
  await delay(200);
  onLog({ time: now(), icon: '📅', message: `Effective date: ${contractData.dates.effective_date}`, type: 'info' });
  await delay(200);
  onLog({ time: now(), icon: '📅', message: `Expiration date: ${contractData.dates.expiration_date}`, type: 'info' });
  onProgress(55);

  onApiCall({
    endpoint: '/api/analyze-contract', method: 'POST', duration: 2134, status: 200,
    request: { model: 'llama-3.3-70b-versatile', temperature: 0.2, max_tokens: 3000, contractType },
    response: { ...contractData },
  });

  await delay(500);

  // Step 4: Risk Analysis
  onLog({ time: now(), icon: '💰', message: 'Analyzing payment terms...', type: 'loading' });
  onProgress(60);
  await delay(1200);

  onLog({ time: now(), icon: '⚖️', message: 'Checking liability clauses...', type: 'loading' });
  await delay(1000);

  onLog({ time: now(), icon: '🔒', message: 'Reviewing confidentiality provisions...', type: 'loading' });
  await delay(800);

  onLog({ time: now(), icon: '⚠️', message: 'Identifying potential risks...', type: 'warning' });
  onProgress(70);
  await delay(1500);

  const riskAnalysis = sampleRiskAnalyses[contractKey];

  for (const issue of riskAnalysis.critical_issues.slice(0, 3)) {
    await delay(600);
    onLog({ time: now(), icon: '⚠️', message: `Risk detected: ${issue.issue}`, type: 'warning' });
  }
  onProgress(80);

  onLog({ time: now(), icon: '✅', message: 'Risk analysis complete', type: 'success' });

  onApiCall({
    endpoint: '/api/analyze-risks', method: 'POST', duration: 3512, status: 200,
    request: { model: 'llama-3.3-70b-versatile', temperature: 0.3, max_tokens: 4000, analysisType: 'risk-assessment' },
    response: { ...riskAnalysis },
  });

  await delay(400);

  // Step 5: Risk Score
  onLog({ time: now(), icon: '📊', message: 'Calculating risk score...', type: 'loading' });
  onProgress(85);
  await delay(1000);
  onLog({ time: now(), icon: '🎯', message: `Risk Score: ${riskAnalysis.risk_score}/10 (${riskAnalysis.risk_level})`, type: riskAnalysis.risk_level === 'High' ? 'warning' : 'info' });

  await delay(500);

  // Step 6: Report Generation
  onLog({ time: now(), icon: '📝', message: 'Generating comprehensive report...', type: 'loading' });
  onProgress(90);
  await delay(1500);
  onLog({ time: now(), icon: '✅', message: 'Report generated', type: 'success' });

  onApiCall({
    endpoint: '/api/generate-report', method: 'POST', duration: 1523, status: 200,
    request: { format: 'html', includeRecommendations: true },
    response: { success: true, reportSize: '24KB', sections: 6 },
  });

  await delay(300);

  // Step 7: Email
  onLog({ time: now(), icon: '📧', message: `Preparing email report...`, type: 'loading' });
  onProgress(95);
  await delay(1200);
  onLog({ time: now(), icon: '✅', message: 'Report ready for download', type: 'success' });

  onApiCall({
    endpoint: '/api/send-email', method: 'POST', duration: 1832, status: 200,
    request: { subject: `Contract Analysis Report - Risk Score: ${riskAnalysis.risk_score}/10` },
    response: { success: true, messageId: crypto.randomUUID() },
  });

  await delay(300);

  const processingTime = Date.now() - startTime;
  onLog({ time: now(), icon: '🎉', message: `Analysis complete! (${(processingTime / 1000).toFixed(1)} seconds)`, type: 'success' });
  onProgress(100);

  return { contractData, riskAnalysis, processingTime };
}
