import type { X402State } from "./types";

const premiumSource = {
  sourceTitle: "Premium distribution dataset: agent-paid API access",
  dataType: "Curated market and protocol signal pack",
  price: "demo",
  accessStatus: "locked" as const,
  whyAgentsNeedThis:
    "Research agents need a clean way to access pay-per-use data without long subscription workflows or shared API keys.",
  howItImprovesResearchQuality:
    "A paid source can add traceable, permissioned data to the evidence stack while preserving a clear access record."
};

export function getLockedSourceState(): X402State {
  return {
    status: 402,
    locked: true,
    message: "HTTP 402 Payment Required",
    source: premiumSource,
    payment: {
      scheme: "x402-demo",
      payload: "payment_required:demo_quote:signaldesk_source_01",
      verification: "simulated"
    }
  };
}

export function unlockSource(payload = "demo-payment-payload"): X402State {
  return {
    status: 200,
    locked: false,
    message: "Source unlocked after simulated x402 payment verification",
    source: {
      ...premiumSource,
      accessStatus: "unlocked"
    },
    payment: {
      scheme: "x402-demo",
      payload,
      verification: "simulated"
    }
  };
}
