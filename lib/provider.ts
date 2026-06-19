import { toMarkdown } from "./exporters";
import { runResearchAgent } from "./researchAgent";
import type { ResearchApiResponse, ResearchOutput } from "./types";

function extractJson(text: string) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;

  try {
    return JSON.parse(text.slice(start, end + 1)) as Partial<ResearchOutput>;
  } catch {
    return null;
  }
}

function readOpenAiText(payload: Record<string, unknown>) {
  if (typeof payload.output_text === "string") return payload.output_text;
  const output = payload.output;
  if (!Array.isArray(output)) return "";
  return output
    .flatMap((item) => {
      const content = (item as { content?: unknown }).content;
      return Array.isArray(content) ? content : [];
    })
    .map((item) => {
      const maybe = item as { text?: string };
      return maybe.text ?? "";
    })
    .join("\n");
}

function mergeWithFallback(candidate: Partial<ResearchOutput> | null, fallback: ResearchOutput): ResearchOutput | null {
  if (!candidate?.title || !candidate.executiveSummary) return null;

  const merged: ResearchOutput = {
    ...fallback,
    ...candidate,
    keyClaims: candidate.keyClaims?.length ? candidate.keyClaims : fallback.keyClaims,
    evidenceCards: candidate.evidenceCards?.length ? candidate.evidenceCards : fallback.evidenceCards,
    distributionReadiness: candidate.distributionReadiness ?? fallback.distributionReadiness,
    risks: candidate.risks?.length ? candidate.risks : fallback.risks,
    counterarguments: candidate.counterarguments?.length ? candidate.counterarguments : fallback.counterarguments,
    agentTrace: candidate.agentTrace?.length ? candidate.agentTrace : fallback.agentTrace,
    finalConclusion: candidate.finalConclusion ?? fallback.finalConclusion,
    exportMarkdown: ""
  };

  merged.exportMarkdown = toMarkdown(merged);
  return merged;
}

async function callOpenAi(thesis: string) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      input: [
        {
          role: "system",
          content:
            "Return only valid JSON matching the Mantle SignalDesk research output schema. Be evidence-backed, cautious, and concise."
        },
        {
          role: "user",
          content: `Generate a source-backed onchain finance research brief for this thesis: ${thesis}`
        }
      ]
    })
  });

  if (!response.ok) throw new Error(`OpenAI provider returned ${response.status}`);
  const payload = (await response.json()) as Record<string, unknown>;
  return extractJson(readOpenAiText(payload));
}

async function callOpenRouter(thesis: string) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return null;

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL ?? "openai/gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Return only valid JSON matching the Mantle SignalDesk research output schema. Be evidence-backed, cautious, and concise."
        },
        {
          role: "user",
          content: `Generate a source-backed onchain finance research brief for this thesis: ${thesis}`
        }
      ],
      response_format: { type: "json_object" }
    })
  });

  if (!response.ok) throw new Error(`OpenRouter provider returned ${response.status}`);
  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return extractJson(payload.choices?.[0]?.message?.content ?? "");
}

export async function runResearchWithProvider(thesis: string): Promise<ResearchApiResponse> {
  const fallback = await runResearchAgent(thesis);
  const hasProvider = Boolean(process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY);

  if (!hasProvider) {
    return { mode: "demo", result: fallback };
  }

  try {
    const candidate = process.env.OPENROUTER_API_KEY ? await callOpenRouter(thesis) : await callOpenAi(thesis);
    const result = mergeWithFallback(candidate, fallback);
    if (!result) return { mode: "demo", result: fallback, providerError: "Provider returned incomplete JSON." };
    return { mode: "provider", result };
  } catch (error) {
    return {
      mode: "demo",
      result: fallback,
      providerError: error instanceof Error ? error.message : "Provider request failed."
    };
  }
}
