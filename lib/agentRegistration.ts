import type { AgentRegistration } from "./types";

export const agentRegistration: AgentRegistration = {
  type: "https://eips.ethereum.org/EIPS/eip-8004#registration-v1",
  name: "Mantle SignalDesk Agent",
  description: "A source-backed AI research agent for onchain finance analysis.",
  image: "https://example.com/mantle-signaldesk-agent.png",
  active: true,
  x402Support: true,
  supportedTrust: ["identity", "reputation", "validation"],
  services: [
    {
      name: "Research Brief Generator",
      type: "web",
      endpoint: "/research"
    },
    {
      name: "Agent Registration",
      type: "json",
      endpoint: "/api/agent-registration"
    },
    {
      name: "x402 Unlock Demo",
      type: "demo",
      endpoint: "/x402-demo"
    }
  ],
  capabilities: [
    "Research planning",
    "Source-backed evidence cards",
    "Claim confidence scoring",
    "Risk flagging",
    "Agent trace generation",
    "Markdown export"
  ],
  registrations: {
    identity: "demo",
    reputation: "demo",
    validation: "demo"
  }
};
