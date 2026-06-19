"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, LockKeyhole, RefreshCw, UnlockKeyhole } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getLockedSourceState } from "@/lib/x402Mock";
import type { X402State } from "@/lib/types";

export function X402UnlockDemo() {
  const [state, setState] = useState<X402State>(getLockedSourceState());
  const [loading, setLoading] = useState(false);

  async function simulatePayment() {
    setLoading(true);
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 850));
      const response = await fetch("/api/x402-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload: "demo-x402-payment-payload" })
      });
      const payload = (await response.json()) as X402State;
      setState(payload);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setState(getLockedSourceState());
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
      <Card className="p-6">
        <Badge tone="amber">Simulation only</Badge>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink">
          x402-style source unlock for research agents.
        </h1>
        <p className="mt-3 text-base leading-7 text-graphite/75">
          This page simulates the payment-required state a research agent might hit when it needs premium data. No real
          payment is processed.
        </p>

        <div className="mt-6 space-y-3 rounded-lg border border-ink/10 bg-white/70 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.1em] text-graphite/60">Current HTTP state</p>
            <Badge tone={state.locked ? "red" : "green"}>{state.status}</Badge>
          </div>
          <p className="text-2xl font-semibold text-ink">{state.message}</p>
          {state.payment ? (
            <pre className="max-h-40 overflow-auto rounded-md bg-ink p-3 text-xs leading-6 text-[#e8fff0]">
              {JSON.stringify(state.payment, null, 2)}
            </pre>
          ) : null}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button onClick={simulatePayment} disabled={!state.locked || loading} size="lg">
            {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <UnlockKeyhole className="h-4 w-4" />}
            {loading ? "Verifying payment payload" : "Simulate x402 Payment"}
          </Button>
          <Button onClick={reset} variant="secondary" size="lg">
            Reset demo
          </Button>
        </div>
      </Card>

      <AnimatePresence mode="wait">
        <motion.div
          key={state.locked ? "locked" : "unlocked"}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28 }}
        >
          <Card className="h-full p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-ink text-mint">
                {state.locked ? <LockKeyhole className="h-6 w-6" /> : <CheckCircle2 className="h-6 w-6" />}
              </span>
              <div>
                <Badge tone={state.locked ? "red" : "green"}>
                  {state.locked ? "Premium source locked" : "Source unlocked"}
                </Badge>
                <h2 className="mt-3 text-2xl font-semibold text-ink">{state.source.sourceTitle}</h2>
                <p className="mt-2 text-sm leading-6 text-graphite/75">{state.source.dataType}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-ink/10 bg-white/70 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-graphite/60">Price</p>
                <p className="mt-2 text-lg font-semibold text-ink">{state.source.price}</p>
              </div>
              <div className="rounded-lg border border-ink/10 bg-white/70 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-graphite/60">Access status</p>
                <p className="mt-2 text-lg font-semibold capitalize text-ink">{state.source.accessStatus}</p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-sm font-semibold text-ink">Why agents need this</p>
                <p className="mt-2 text-sm leading-6 text-graphite/75">{state.source.whyAgentsNeedThis}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">How it improves research quality</p>
                <p className="mt-2 text-sm leading-6 text-graphite/75">
                  {state.source.howItImprovesResearchQuality}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
