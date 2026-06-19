export type SourceType =
  | "official_docs"
  | "protocol_spec"
  | "research"
  | "market_data"
  | "demo_source";

export type SupportLevel = "strong" | "medium" | "weak";

export type RiskSeverity = "low" | "medium" | "high";

export type TraceStatus = "complete" | "warning" | "skipped";

export interface ResearchSource {
  id: string;
  name: string;
  type: SourceType;
  url: string;
  summary: string;
  relevance: string;
}

export interface KeyClaim {
  claim: string;
  supportLevel: SupportLevel;
  confidence: number;
  sourceId: string;
  whyItMatters: string;
}

export interface EvidenceCardData {
  id: string;
  claim: string;
  sourceName: string;
  sourceType: SourceType;
  confidence: number;
  summary: string;
  whyItMatters: string;
  risk: string;
}

export interface DistributionReadiness {
  overall: number;
  infrastructure: number;
  agentCompatibility: number;
  dataAccess: number;
  trustLayer: number;
  liquidity: number;
  complianceFriction: number;
}

export interface ResearchRisk {
  title: string;
  severity: RiskSeverity;
  description: string;
  mitigation: string;
}

export interface AgentTraceItem {
  step: string;
  status: TraceStatus;
  detail: string;
  timestamp: string;
}

export interface ResearchOutput {
  title: string;
  thesis: string;
  executiveSummary: string;
  keyClaims: KeyClaim[];
  evidenceCards: EvidenceCardData[];
  distributionReadiness: DistributionReadiness;
  risks: ResearchRisk[];
  counterarguments: string[];
  agentTrace: AgentTraceItem[];
  finalConclusion: string;
  exportMarkdown: string;
}

export interface ResearchApiResponse {
  mode: "demo" | "provider";
  result: ResearchOutput;
  providerError?: string;
}

export interface AgentRegistrationService {
  name: string;
  type: "web" | "json" | "demo";
  endpoint: string;
}

export interface AgentRegistration {
  type: string;
  name: string;
  description: string;
  image: string;
  active: boolean;
  x402Support: boolean;
  supportedTrust: string[];
  services: AgentRegistrationService[];
  capabilities: string[];
  registrations: {
    identity: "demo";
    reputation: "demo";
    validation: "demo";
  };
}

export interface X402Source {
  sourceTitle: string;
  dataType: string;
  price: string;
  accessStatus: "locked" | "unlocked";
  whyAgentsNeedThis: string;
  howItImprovesResearchQuality: string;
}

export interface X402State {
  status: 402 | 200;
  locked: boolean;
  message: string;
  source: X402Source;
  payment?: {
    scheme: "x402-demo";
    payload: string;
    verification: "simulated";
  };
}
