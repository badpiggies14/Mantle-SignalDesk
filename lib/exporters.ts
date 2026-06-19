import type { ResearchOutput } from "./types";
import { slugify, sourceTypeLabel } from "./utils";

export function toMarkdown(brief: ResearchOutput) {
  const claims = brief.keyClaims
    .map(
      (claim) =>
        `- **${claim.supportLevel.toUpperCase()} / ${claim.confidence}%**: ${claim.claim}\n  - Why it matters: ${claim.whyItMatters}`
    )
    .join("\n");

  const evidence = brief.evidenceCards
    .map(
      (card) =>
        `### ${card.sourceName}\n- Type: ${sourceTypeLabel(card.sourceType)}\n- Confidence: ${card.confidence}%\n- Claim: ${card.claim}\n- Summary: ${card.summary}\n- Risk: ${card.risk}`
    )
    .join("\n\n");

  const risks = brief.risks
    .map(
      (risk) =>
        `- **${risk.title} (${risk.severity})**: ${risk.description}\n  - Mitigation: ${risk.mitigation}`
    )
    .join("\n");

  return `# ${brief.title}

## Thesis
${brief.thesis}

## Executive Summary
${brief.executiveSummary}

## Key Claims
${claims}

## Evidence Stack
${evidence}

## Distribution Readiness
- Overall: ${brief.distributionReadiness.overall}%
- Infrastructure: ${brief.distributionReadiness.infrastructure}%
- Agent compatibility: ${brief.distributionReadiness.agentCompatibility}%
- Data access: ${brief.distributionReadiness.dataAccess}%
- Trust layer: ${brief.distributionReadiness.trustLayer}%
- Liquidity: ${brief.distributionReadiness.liquidity}%
- Compliance friction: ${brief.distributionReadiness.complianceFriction}%

## Risk Radar
${risks}

## Counterarguments
${brief.counterarguments.map((item) => `- ${item}`).join("\n")}

## Final Conclusion
${brief.finalConclusion}
`;
}

export function toXThread(brief: ResearchOutput) {
  const coreClaim = brief.keyClaims[0]?.claim ?? brief.thesis;
  const topRisk = brief.risks.find((risk) => risk.severity === "high") ?? brief.risks[0];

  return `1/ I built Mantle SignalDesk: a source-backed research agent for onchain finance.

2/ Core thesis:
${brief.thesis}

3/ Main claim:
${coreClaim}

4/ The workflow turns a messy thesis into evidence cards, confidence scores, risk flags, and a transparent agent trace.

5/ Distribution readiness score:
${brief.distributionReadiness.overall}/100

6/ Important risk:
${topRisk ? `${topRisk.title}: ${topRisk.description}` : "Requires further validation against live market data."}

7/ The point is not AI-generated certainty. It is agent-readable research with traceable claims and visible uncertainty.`;
}

export function toSubmissionSummary(brief: ResearchOutput) {
  return `Mantle SignalDesk is a Track 2 research agent that converts onchain finance theses into evidence-backed briefs. The live example evaluates the thesis "${brief.thesis}" through source cards, confidence scoring, risk flags, a distribution readiness score, and a transparent agent trace. The app works in deterministic demo mode without API keys and includes ERC-8004-inspired identity plus an x402-style source unlock simulation.`;
}

export function downloadMarkdown(brief: ResearchOutput) {
  if (typeof document === "undefined") return;
  const markdown = brief.exportMarkdown || toMarkdown(brief);
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${slugify(brief.title) || "mantle-signaldesk-brief"}.md`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
