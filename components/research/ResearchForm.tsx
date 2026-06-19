"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import exampleBrief from "@/data/exampleBrief.json";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ResearchOutput } from "./ResearchOutput";
import type { ResearchApiResponse, ResearchOutput as ResearchOutputType } from "@/lib/types";

const chips = [
  "Tokenized asset distribution",
  "Agentic onchain finance",
  "Stablecoin payment APIs",
  "x402 research marketplaces",
  "ERC-8004 agent reputation",
  "Mantle DeFi distribution",
  "Pay-per-access data agents"
];

const loadingSteps = ["Normalize thesis", "Plan questions", "Retrieve sources", "Extract claims", "Score confidence", "Write brief"];

export function ResearchForm() {
  const [thesis, setThesis] = useState(
    "The next move in onchain finance is distribution, not issuance."
  );
  const [brief, setBrief] = useState<ResearchOutputType | null>(null);
  const [mode, setMode] = useState<"demo" | "provider">("demo");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    const cleanThesis = thesis.trim();
    if (!cleanThesis) {
      setError("Enter a thesis first. SignalDesk needs a claim to investigate.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ thesis: cleanThesis })
      });
      const payload = (await response.json()) as ResearchApiResponse | { error?: string };
      if (!response.ok || !("result" in payload)) {
        throw new Error("error" in payload && payload.error ? payload.error : "Research request failed.");
      }
      setBrief(payload.result);
      setMode(payload.mode);
    } catch (caught) {
      const fallback = exampleBrief as ResearchOutputType;
      setBrief({ ...fallback, thesis: cleanThesis });
      setMode("demo");
      setError(
        caught instanceof Error
          ? `${caught.message} Showing deterministic demo output instead.`
          : "Showing deterministic demo output instead."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card className="p-5 md:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <Badge tone="green">Research Agent</Badge>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink">
              Generate an evidence-backed onchain finance brief.
            </h1>
            <p className="mt-3 text-base leading-7 text-graphite/75">
              Enter a thesis. SignalDesk plans questions, selects curated sources, extracts claims, scores confidence,
              flags risks, and returns an exportable research brief.
            </p>
          </div>
          <Badge tone="amber">Works without API keys</Badge>
        </div>

        <div className="mt-6">
          <label htmlFor="thesis" className="text-sm font-semibold text-ink">
            Research thesis
          </label>
          <textarea
            id="thesis"
            value={thesis}
            onChange={(event) => setThesis(event.target.value)}
            className="mt-2 min-h-36 w-full rounded-lg border border-ink/15 bg-white p-4 text-base leading-7 text-ink outline-none transition placeholder:text-graphite/50 focus:border-moss focus:ring-4 focus:ring-moss/10"
            placeholder="Example: Tokenized assets need better distribution, not just issuance tooling."
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              className="min-h-10 rounded-md border border-ink/10 bg-white px-3 text-sm font-semibold text-ink/75 transition hover:border-moss/40 hover:text-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
              onClick={() => setThesis(chip)}
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button onClick={handleGenerate} disabled={loading} size="lg">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
            {loading ? "Generating brief" : "Generate research brief"}
          </Button>
          <p className="text-sm leading-6 text-graphite/70">
            Provider keys are optional. Failures automatically fall back to deterministic demo mode.
          </p>
        </div>

        {error ? (
          <p className="mt-4 rounded-md border border-[#c6922d]/25 bg-[#fff8df] p-3 text-sm font-medium text-[#765300]">
            {error}
          </p>
        ) : null}
      </Card>

      <AnimatePresence>
        {loading ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6"
          >
            {loadingSteps.map((step, index) => (
              <div key={step} className="rounded-lg border border-ink/10 bg-white/75 p-4">
                <div className="mb-3 h-1.5 overflow-hidden rounded-md bg-ink/10">
                  <motion.div
                    className="h-full rounded-md bg-moss"
                    initial={{ width: "10%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse", delay: index * 0.08 }}
                  />
                </div>
                <p className="text-sm font-semibold text-ink">{step}</p>
              </div>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {brief ? <ResearchOutput brief={brief} mode={mode} /> : null}
    </div>
  );
}
