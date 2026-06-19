# Mantle SignalDesk

Mantle SignalDesk is an AI-powered research operating system for onchain finance. It turns messy theses into structured, source-backed research briefs with evidence cards, confidence scoring, risk flags, transparent agent traces, exportable outputs, and an ERC-8004/x402-inspired agent layer.

## Overview

The app is built for the Mantle Research Challenge, Track 2: The Research Agent. It is designed to help judges understand within 60 seconds what the agent does, why it matters, how it works, and how others can build on the workflow.

## Challenge fit

Track 2 asks for a research agent, tool, dashboard, script, or workflow that helps others research onchain finance better. SignalDesk provides a working dashboard and deterministic research pipeline that converts a thesis into a reusable analyst brief.

## What the agent does

- Normalizes a research thesis.
- Plans 3-5 research questions.
- Retrieves curated source metadata.
- Extracts traceable claims.
- Scores confidence by source type and directness.
- Flags risks and counterarguments.
- Generates a brief, evidence stack, readiness score, trace timeline, and exports.

## Why it is useful

Most crypto research is scattered across docs, posts, dashboards, and opinions. SignalDesk makes the evidence trail visible so analysts can inspect the source, confidence, risk, and reasoning behind each claim.

## Features

- Evidence cards
- Confidence scoring
- Distribution readiness score
- Risk radar
- Agent trace timeline
- Markdown export
- X thread and submission summary copy actions
- ERC-8004-inspired agent passport
- x402-style HTTP 402 unlock simulation
- Demo mode that works without API keys

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React Server Components where appropriate
- Client components for forms, tabs, copy/download, and animated flows
- Framer Motion
- Lucide React
- Static JSON demo data
- Optional OpenAI/OpenRouter provider abstraction

## How the research pipeline works

The core pipeline lives in `lib/researchAgent.ts`:

1. `normalizeThesis()`
2. `planResearch()`
3. `retrieveSources()`
4. `extractClaims()`
5. `scoreClaims()`
6. `generateBrief()`
7. `buildAgentTrace()`
8. `runResearchAgent()`

The API route uses `lib/provider.ts`. If `OPENAI_API_KEY` or `OPENROUTER_API_KEY` exists, the server attempts a provider call. If no key exists or the provider fails, it returns deterministic demo output.

## Local setup

```bash
npm install
npm run dev
npm run build
```

## Environment variables

```bash
OPENAI_API_KEY=
OPENROUTER_API_KEY=
OPENAI_MODEL=
OPENROUTER_MODEL=
```

The app works without API keys using deterministic demo mode.

## Demo mode

Demo mode uses curated static data from:

- `data/exampleBrief.json`
- `data/mantleSources.json`
- `data/scoringRubric.json`
- `data/exampleThreads.json`

Demo interpretation is clearly marked when a source is not an official or protocol reference.

## Routes

- `/` landing page
- `/research` research agent
- `/example` live example report
- `/agent` agent identity passport
- `/x402-demo` simulated source unlock
- `/walkthrough` judge walkthrough
- `/api/research` research generation API
- `/api/agent-registration` ERC-8004-inspired registration JSON
- `/api/x402-demo` locked/unlocked x402 mock states
- `/api/health` health check

## Submission walkthrough

1. Open the landing page.
2. Open the live example.
3. Review evidence cards.
4. Check the agent trace.
5. Try the research page.
6. View agent identity.
7. Try the x402 demo.

## Limitations

- Demo mode uses static curated sources.
- Not financial advice.
- x402 flow is simulation only.
- ERC-8004 registration is inspired/demo-compatible and not deployed onchain.
- Live market data ingestion is not included in v1.

## Future improvements

- Real source ingestion
- Wallet login
- Real x402 payment
- Real agent registry
- Live onchain analytics
- Collaborative research spaces
