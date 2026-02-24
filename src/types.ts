export interface TerminalLog {
  time: string;
  icon: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'loading';
}

export interface ApiCall {
  endpoint: string;
  method: string;
  duration: number;
  status: number;
  request?: Record<string, unknown>;
  response?: Record<string, unknown>;
}

export interface PerformanceData {
  total: number;
  breakdown: Record<string, number>;
}

export interface Party {
  name: string;
  role: string;
  address: string;
}

export interface ContractData {
  parties: Party[];
  dates: {
    effective_date: string;
    expiration_date: string;
    notice_period: string;
  };
  payment: {
    amount: string;
    schedule: string;
    method: string;
    currency: string;
  };
  obligations: {
    party_a: string[];
    party_b: string[];
  };
  termination: {
    conditions: string[];
    notice_required: string;
    penalties: string;
  };
  liability: {
    limitation: string;
    indemnification: string;
    insurance: string;
  };
  other_clauses: {
    confidentiality: string;
    non_compete: string;
    governing_law: string;
  };
}

export interface CriticalIssue {
  issue: string;
  severity: 'high' | 'medium' | 'low';
  clause: string;
  explanation: string;
  recommendation: string;
}

export interface MissingProtection {
  protection: string;
  importance: string;
  recommendation: string;
}

export interface UnfavorableTerm {
  term: string;
  why_unfavorable: string;
  negotiation_tip: string;
}

export interface RiskAnalysis {
  risk_score: number;
  risk_level: 'Low' | 'Medium' | 'High';
  critical_issues: CriticalIssue[];
  missing_protections: MissingProtection[];
  unfavorable_terms: UnfavorableTerm[];
  positive_aspects: string[];
  summary: string;
}

export interface AnalysisResult {
  contractData: ContractData;
  riskAnalysis: RiskAnalysis;
  processingTime: number;
}
