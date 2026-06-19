# Mantle SignalDesk — Source-backed AI Research Agent for Onchain Finance

## Track

Track 2: The Research Agent

## Short description

A research agent that converts onchain finance theses into evidence-backed briefs with confidence scoring, risk flags, and transparent agent traces.

## What it does

Mantle SignalDesk turns a thesis into a structured research output. The agent plans research questions, retrieves curated source metadata, extracts claims, scores confidence, flags risks, generates counterarguments, builds an agent trace, and exports the final brief as Markdown or social/submission drafts.

## Why it is useful

Most onchain finance research is scattered across posts, docs, dashboards, and opinions. The problem is not generating more prose. The problem is showing what claims are supported, which sources matter, where confidence is weak, and what risks remain unresolved.

## How it was built

The MVP uses Next.js App Router, TypeScript, Tailwind CSS, static source data, deterministic research-agent logic, and an optional OpenAI/OpenRouter provider abstraction. It works without API keys using fallback demo mode.

## Live example

The live example evaluates this thesis:

The next move in onchain finance is distribution, not issuance.

The report shows an executive thesis, Signal Map, Evidence Stack, Distribution Readiness Score, Risk Radar, Counterarguments, Agent Trace Timeline, and final conclusion.

## How it uses Mantle references conceptually

- Mantle/onchain finance context: Mantle is treated as relevant scalable infrastructure in a broader onchain finance distribution stack.
- ERC-8004-inspired identity passport: the agent exposes capabilities, services, trust modes, and registration JSON.
- x402-inspired payment unlock demo: the app simulates HTTP 402 payment-required source access for research/data agents.
- AI agent workflow: the agent makes planning, retrieval, extraction, scoring, writing, and export visible.

## Limitations

- Demo mode uses curated static data.
- Not a real financial advisor.
- x402 simulation only.
- ERC-8004 registration is not deployed unless a later deployment is added.

## Future improvements

- Real source ingestion
- Wallet login
- Real x402 payment
- Real agent registry
- Live onchain analytics
- Collaborative research spaces

## X post draft

I built Mantle SignalDesk for the Mantle Research Challenge.

Most onchain finance research has one problem:
it sounds smart, but the evidence trail is weak.

So I built a research agent that turns a thesis into:

* source-backed research brief
* evidence cards
* confidence scoring
* risk flags
* transparent agent trace
* ERC-8004-inspired agent identity
* x402-style source unlock demo

Core thesis:
The next move in onchain finance is distribution, not issuance.

Tokenized assets are not only waiting for better issuance.
They need trusted agents, paid data flows, reliable discovery, and scalable settlement rails.

Live demo:
[ADD LINK]

GitHub:
[ADD LINK]

@Mantle_Official

## Participation form summary

Mantle SignalDesk is a source-backed AI research agent for onchain finance. It converts messy theses into structured briefs with evidence cards, confidence scores, risk flags, agent traces, Markdown export, an ERC-8004-inspired identity passport, and an x402-style source unlock simulation. The demo thesis argues that the next bottleneck in onchain finance is distribution, not issuance.
