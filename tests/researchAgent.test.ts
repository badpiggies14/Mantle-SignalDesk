import { describe, expect, it } from "vitest";
import { runResearchAgent } from "../lib/researchAgent";
import { toMarkdown, toSubmissionSummary, toXThread } from "../lib/exporters";
import { getLockedSourceState, unlockSource } from "../lib/x402Mock";

describe("research agent pipeline", () => {
  it("turns a thesis into a traceable research brief", async () => {
    const result = await runResearchAgent(
      "The next move in onchain finance is distribution, not issuance."
    );

    expect(result.title.toLowerCase()).toContain("distribution");
    expect(result.evidenceCards.length).toBeGreaterThanOrEqual(5);
    expect(result.keyClaims.length).toBeGreaterThanOrEqual(4);
    expect(result.agentTrace.map((item) => item.step)).toContain("Score");
    expect(result.distributionReadiness.overall).toBeGreaterThan(60);
    expect(result.risks.some((risk) => risk.severity === "high")).toBe(true);
  });

  it("produces reusable exports from the brief", async () => {
    const result = await runResearchAgent("Mantle DeFi distribution");

    expect(toMarkdown(result)).toContain("# ");
    expect(toMarkdown(result)).toContain("## Evidence Stack");
    expect(toXThread(result)).toContain("1/");
    expect(toSubmissionSummary(result)).toContain("Mantle SignalDesk");
  });
});

describe("x402 mock", () => {
  it("moves from payment required to unlocked source state", () => {
    const locked = getLockedSourceState();
    const unlocked = unlockSource("demo-payload");

    expect(locked.status).toBe(402);
    expect(locked.locked).toBe(true);
    expect(unlocked.status).toBe(200);
    expect(unlocked.locked).toBe(false);
    expect(unlocked.source.accessStatus).toBe("unlocked");
  });
});
