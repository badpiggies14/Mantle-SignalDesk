import type { DistributionReadiness, SourceType, SupportLevel } from "./types";
import { clamp } from "./utils";

const sourceBaseConfidence: Record<SourceType, number> = {
  official_docs: 86,
  protocol_spec: 82,
  research: 74,
  market_data: 70,
  demo_source: 58
};

export function scoreConfidence(sourceType: SourceType, directness: "direct" | "inferred" | "speculative") {
  const directnessDelta = {
    direct: 8,
    inferred: 0,
    speculative: -14
  }[directness];

  return clamp(sourceBaseConfidence[sourceType] + directnessDelta);
}

export function supportLevelFromConfidence(confidence: number): SupportLevel {
  if (confidence >= 78) return "strong";
  if (confidence >= 60) return "medium";
  return "weak";
}

export function calculateDistributionReadiness(thesis: string): DistributionReadiness {
  const normalized = thesis.toLowerCase();
  const mentionsAgents = /agent|erc-8004|reputation|identity/.test(normalized);
  const mentionsPayments = /x402|payment|api|data|unlock/.test(normalized);
  const mentionsMantle = /mantle|evm|settlement|defi/.test(normalized);
  const mentionsRwa = /tokenized|asset|rwa|distribution|liquidity/.test(normalized);

  const infrastructure = mentionsMantle ? 84 : 76;
  const agentCompatibility = mentionsAgents ? 82 : 73;
  const dataAccess = mentionsPayments ? 80 : 72;
  const trustLayer = mentionsAgents ? 78 : 68;
  const liquidity = mentionsRwa ? 70 : 64;
  const complianceFriction = mentionsRwa ? 56 : 62;

  const overall = clamp(
    infrastructure * 0.2 +
      agentCompatibility * 0.18 +
      dataAccess * 0.17 +
      trustLayer * 0.17 +
      liquidity * 0.16 +
      complianceFriction * 0.12
  );

  return {
    overall,
    infrastructure,
    agentCompatibility,
    dataAccess,
    trustLayer,
    liquidity,
    complianceFriction
  };
}
