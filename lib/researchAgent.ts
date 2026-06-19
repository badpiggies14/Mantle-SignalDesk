import mantleSources from "../data/mantleSources.json";
import { toMarkdown } from "./exporters";
import { calculateDistributionReadiness, scoreConfidence, supportLevelFromConfidence } from "./scoring";
import type {
  AgentTraceItem,
  EvidenceCardData,
  KeyClaim,
  ResearchOutput,
  ResearchRisk,
  ResearchSource
} from "./types";
import { deterministicTimestamp } from "./utils";

const sources = mantleSources as ResearchSource[];

const defaultThesis =
  "The next move in onchain finance is distribution, not issuance. Tokenized assets do not only need better issuance infrastructure. They need trusted agent discovery, pay-per-access data flows, verifiable research workflows, scalable settlement rails, and better distribution channels.";

export function normalizeThesis(thesis: string) {
  return thesis.replace(/\s+/g, " ").trim() || defaultThesis;
}

export function planResearch(thesis: string) {
  const normalized = normalizeThesis(thesis);
  return [
    `What infrastructure does this thesis require: ${normalized}?`,
    "Which sources directly support the distribution layer claim?",
    "Where does the argument rely on demo interpretation or assumptions?",
    "Which risks could invalidate the conclusion?",
    "How can the brief be exported so another analyst can reuse the workflow?"
  ];
}

export function retrieveSources(thesis: string) {
  const normalized = thesis.toLowerCase();
  const ranked = sources.map((source) => {
    let score = source.type === "official_docs" || source.type === "protocol_spec" ? 2 : 1;
    if (normalized.includes("mantle") && source.id.includes("mantle")) score += 3;
    if (/agent|identity|erc-8004|reputation/.test(normalized) && source.id.includes("erc")) score += 3;
    if (/x402|payment|unlock|data/.test(normalized) && source.id.includes("x402")) score += 3;
    if (/distribution|tokenized|liquidity|risk/.test(normalized) && source.id.includes("signaldesk")) score += 2;
    return { source, score };
  });

  return ranked
    .sort((a, b) => b.score - a.score)
    .map((item) => item.source)
    .slice(0, 6);
}

export function extractClaims(thesis: string, selectedSources: ResearchSource[]): KeyClaim[] {
  const claimTemplates: Record<string, Omit<KeyClaim, "supportLevel" | "confidence"> & { directness: "direct" | "inferred" | "speculative" }> = {
    "mantle-docs": {
      claim:
        "Scalable EVM infrastructure matters because onchain finance apps need low-friction execution and broad developer compatibility.",
      sourceId: "mantle-docs",
      whyItMatters:
        "Distribution workflows are only useful if developers can build repeatable, low-friction applications on top of the rails.",
      directness: "direct"
    },
    "mantle-site": {
      claim:
        "Mantle is best framed as relevant infrastructure in a broader agentic finance stack, not as a complete distribution answer by itself.",
      sourceId: "mantle-site",
      whyItMatters: "This keeps the conclusion honest and avoids overstating what one network layer can prove.",
      directness: "inferred"
    },
    "erc-8004": {
      claim:
        "Agent identity matters because future research and finance agents need discoverability, reputation, and validation.",
      sourceId: "erc-8004",
      whyItMatters: "Traceable research becomes more reusable when users can inspect the agent that produced it.",
      directness: "direct"
    },
    x402: {
      claim:
        "x402-style payments matter because agents need a simple way to pay for API and data access without traditional subscription friction.",
      sourceId: "x402",
      whyItMatters: "Agent-paid data access turns source retrieval into a visible part of the workflow.",
      directness: "inferred"
    },
    "http-402": {
      claim: "Explicit payment-required states make source access easier to explain and audit.",
      sourceId: "http-402",
      whyItMatters: "Research users can see what was locked, what changed, and why the source entered the brief.",
      directness: "inferred"
    },
    "signaldesk-distribution-note": {
      claim:
        "Distribution readiness is a multi-factor problem across liquidity, trust, data access, compliance, and user-facing workflows.",
      sourceId: "signaldesk-distribution-note",
      whyItMatters: "A scorecard gives analysts a structured way to compare weak and strong parts of a thesis.",
      directness: "speculative"
    },
    "signaldesk-risk-note": {
      claim:
        "Evidence-backed research matters because onchain finance decisions need traceable claims, not just fluent summaries.",
      sourceId: "signaldesk-risk-note",
      whyItMatters: "Risk-aware briefs are more useful than confident prose when source quality varies.",
      directness: "speculative"
    }
  };

  const claims = selectedSources
    .map((source) => {
      const template = claimTemplates[source.id];
      if (!template) return null;
      const confidence = scoreConfidence(source.type, template.directness);
      return {
        claim: template.claim,
        supportLevel: supportLevelFromConfidence(confidence),
        confidence,
        sourceId: template.sourceId,
        whyItMatters: template.whyItMatters
      };
    })
    .filter(Boolean) as KeyClaim[];

  if (claims.length >= 4) return claims;

  return [
    ...claims,
    {
      claim: `The thesis "${normalizeThesis(thesis)}" requires separate validation across infrastructure, demand, and trust layers.`,
      supportLevel: "medium",
      confidence: 64,
      sourceId: "signaldesk-risk-note",
      whyItMatters: "The fallback claim prevents the agent from pretending a broad thesis has one decisive source."
    }
  ];
}

export function scoreClaims(claims: KeyClaim[]) {
  return claims.map((claim) => ({
    ...claim,
    supportLevel: supportLevelFromConfidence(claim.confidence)
  }));
}

function buildEvidenceCards(selectedSources: ResearchSource[], claims: KeyClaim[]): EvidenceCardData[] {
  return selectedSources.map((source, index) => {
    const claim = claims.find((item) => item.sourceId === source.id) ?? claims[index % claims.length];
    const confidence = claim?.confidence ?? scoreConfidence(source.type, source.type === "demo_source" ? "speculative" : "inferred");
    return {
      id: `ev-${source.id}`,
      claim: claim?.claim ?? source.relevance,
      sourceName: source.name,
      sourceType: source.type,
      confidence,
      summary: source.summary,
      whyItMatters: claim?.whyItMatters ?? source.relevance,
      risk:
        source.type === "demo_source"
          ? "Demo interpretation requires further validation with live data."
          : "Source supports the workflow, but the claim still needs topic-specific context."
    };
  });
}

function buildRisks(): ResearchRisk[] {
  return [
    {
      title: "Liquidity does not arrive automatically",
      severity: "high",
      description:
        "Better rails and better research do not guarantee market depth, active buyers, or compelling tokenized products.",
      mitigation: "Pair the workflow with live liquidity dashboards, user segmentation, and demand-side research."
    },
    {
      title: "Regulatory friction can shape distribution",
      severity: "high",
      description:
        "Tokenized assets may face jurisdictional restrictions, transfer controls, and disclosure requirements.",
      mitigation: "Treat compliance as a scoring dimension and require source-specific legal review for production use."
    },
    {
      title: "Agent reputation is early",
      severity: "medium",
      description:
        "Identity metadata is useful, but reputation and validation need adoption before they become strong trust signals.",
      mitigation: "Show ERC-8004 support as inspired/demo-compatible and add a real registry integration later."
    },
    {
      title: "Paid data can still be wrong",
      severity: "medium",
      description:
        "An x402-style unlock improves access accounting, but it does not prove that the unlocked data is accurate.",
      mitigation: "Score source type, freshness, directness, and contradictory evidence."
    },
    {
      title: "Research workflow may overfit the demo thesis",
      severity: "low",
      description:
        "A polished sample can hide weak generalization if future topics use the same source set too aggressively.",
      mitigation: "Expose source cards, counterarguments, and trace details so users can see what was reused."
    }
  ];
}

export function buildAgentTrace(questionCount: number, sourceCount: number, claimCount: number): AgentTraceItem[] {
  const rows: Array<Omit<AgentTraceItem, "timestamp">> = [
    {
      step: "Normalize",
      status: "complete",
      detail: "Cleaned the thesis and detected onchain finance distribution, agent workflow, and source access themes."
    },
    {
      step: "Plan",
      status: "complete",
      detail: `Generated ${questionCount} research questions covering infrastructure, trust, evidence, risk, and export.`
    },
    {
      step: "Retrieve",
      status: "complete",
      detail: `Selected ${sourceCount} curated sources, including official/protocol references and demo-marked notes.`
    },
    {
      step: "Extract",
      status: "complete",
      detail: `Converted source relevance into ${claimCount} traceable research claims.`
    },
    {
      step: "Score",
      status: "warning",
      detail:
        "Raised confidence for official/protocol sources and downgraded demo interpretation where live validation is missing."
    },
    {
      step: "Write",
      status: "complete",
      detail: "Generated the brief, evidence stack, risk radar, counterarguments, and exportable Markdown."
    }
  ];

  return rows.map((row, index) => ({ ...row, timestamp: deterministicTimestamp(index) }));
}

export function generateBrief(thesis: string, selectedSources: ResearchSource[], claims: KeyClaim[]): ResearchOutput {
  const normalizedThesis = normalizeThesis(thesis);
  const scoredClaims = scoreClaims(claims);
  const evidenceCards = buildEvidenceCards(selectedSources, scoredClaims);
  const distributionReadiness = calculateDistributionReadiness(normalizedThesis);
  const risks = buildRisks();
  const agentTrace = buildAgentTrace(planResearch(normalizedThesis).length, selectedSources.length, scoredClaims.length);
  const mentionsDistribution = /distribution|tokenized|issuance|asset/i.test(normalizedThesis);

  const brief: ResearchOutput = {
    title: mentionsDistribution
      ? "Distribution, not issuance, is the next bottleneck in onchain finance"
      : `Research brief: ${normalizedThesis.slice(0, 82)}`,
    thesis: normalizedThesis,
    executiveSummary:
      "SignalDesk treats the thesis as a research workflow rather than a prompt. It breaks the idea into questions, retrieves curated sources, extracts traceable claims, scores confidence, flags risks, and returns a reusable brief. The conclusion is useful because it preserves uncertainty: Mantle can be relevant infrastructure, ERC-8004-style identity can strengthen agent trust, and x402-style access can make paid data flows more transparent, but each layer still requires validation.",
    keyClaims: scoredClaims,
    evidenceCards,
    distributionReadiness,
    risks,
    counterarguments: [
      "Issuance infrastructure still matters; poor issuance UX can block distribution before it starts.",
      "Some tokenized assets may win through regulated distribution partnerships rather than open agent workflows.",
      "Agent-readable research can improve diligence, but it cannot replace domain experts, legal review, or live market data.",
      "Mantle is relevant infrastructure in the stack, not a complete distribution solution by itself."
    ],
    agentTrace,
    finalConclusion:
      "The thesis is directionally credible but not settled. Distribution readiness depends on infrastructure, trusted agents, paid data access, liquidity, and compliance. The MVP demonstrates a transparent research workflow; the production version should add live source ingestion, onchain analytics, and real agent registration.",
    exportMarkdown: ""
  };

  brief.exportMarkdown = toMarkdown(brief);
  return brief;
}

export async function runResearchAgent(thesis: string): Promise<ResearchOutput> {
  const normalizedThesis = normalizeThesis(thesis);
  const questions = planResearch(normalizedThesis);
  const selectedSources = retrieveSources(normalizedThesis);
  const claims = extractClaims(questions.join(" "), selectedSources);
  return generateBrief(normalizedThesis, selectedSources, claims);
}
