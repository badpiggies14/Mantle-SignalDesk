"use client";

import { motion } from "framer-motion";
import { Activity, ArrowRight, CheckCircle2, Clock3, FileText, Radar, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { SignalDeskLogo } from "@/components/brand/SignalDeskLogo";
import { Badge } from "@/components/ui/Badge";
import { buttonClassName } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { RemotionSignalDeck } from "./RemotionSignalDeck";

export function Hero() {
  return (
    <section className="overflow-hidden pb-12 pt-10 md:pb-20 md:pt-16">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-center"
        >
          <h1 className="font-display text-4xl font-extrabold leading-[0.98] text-ink sm:text-5xl lg:text-[4rem]">
            <span className="block">Research onchain finance</span>
            <span className="block text-moss">like an analyst,</span>
            <span className="block bg-[linear-gradient(90deg,#0e2b22,#1f7a4d_48%,#0a8278_78%,#936f18)] bg-clip-text text-transparent">
              not a prompt engineer.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-graphite/80">
            Mantle SignalDesk turns messy onchain finance questions into evidence-backed research briefs with source
            cards, confidence scoring, risk flags, and transparent agent traces.
          </p>
          <div className="mt-6 max-w-2xl">
            <RemotionSignalDeck />
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/example" className={buttonClassName({ variant: "primary", size: "lg" })}>
              Try Live Example
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/research" className={buttonClassName({ variant: "secondary", size: "lg" })}>
              Generate Research Brief
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="min-w-0"
          aria-label="Mantle SignalDesk dashboard preview"
        >
          <Card className="relative overflow-hidden p-4 sm:p-5">
            <span className="signal-sweep" aria-hidden="true" />
            <div className="flex flex-col gap-3 border-b border-ink/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <SignalDeskLogo size="sm" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-moss">Research Command Desk</p>
                  <h2 className="mt-1 text-lg font-semibold text-ink">Distribution thesis run</h2>
                </div>
              </div>
              <Badge tone="green">Demo mode active</Badge>
            </div>

            <div className="grid gap-4 pt-4 lg:grid-cols-[0.9fr_1.1fr_0.85fr]">
              <div className="space-y-3">
                <div className="soft-float rounded-md border border-ink/10 bg-white p-3">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                    <FileText className="h-4 w-4 text-moss" />
                    Thesis input
                  </div>
                  <p className="text-sm leading-6 text-graphite/75">
                    The next move in onchain finance is distribution, not issuance.
                  </p>
                </div>
                {["Plan", "Retrieve", "Extract", "Score", "Write"].map((step, index) => (
                  <div key={step} className="flex items-center gap-3 rounded-md border border-ink/10 bg-white/70 p-3">
                    <span className="grid h-7 w-7 place-items-center rounded-md bg-moss/10 text-xs font-bold text-moss">
                      {index + 1}
                    </span>
                    <span className="signal-dot text-sm font-semibold text-ink">{step}</span>
                    <CheckCircle2 className="ml-auto h-4 w-4 text-moss" />
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="rounded-md border border-ink/10 bg-white p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
                    <Activity className="h-4 w-4 text-moss" />
                    Evidence Stack
                  </div>
                  {[
                    ["Mantle docs", "official docs", 88],
                    ["ERC-8004", "protocol spec", 84],
                    ["x402 pattern", "protocol spec", 76]
                  ].map(([name, type, score]) => (
                    <div key={name} className="border-t border-ink/8 py-3 first:border-t-0 first:pt-0">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-ink">{name}</p>
                        <span className="text-xs font-semibold text-graphite/70">{score}%</span>
                      </div>
                      <p className="mt-1 text-xs uppercase tracking-[0.08em] text-graphite/60">{type}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-md border border-ink/10 bg-[#f8fbf4] p-4">
                  <p className="text-sm font-semibold text-ink">Agent trace</p>
                  <div className="mt-3 space-y-2">
                    {["Source confidence raised", "Demo interpretation flagged", "Markdown export generated"].map(
                      (item) => (
                        <div key={item} className="flex items-start gap-2 text-sm text-graphite/75">
                          <Clock3 className="mt-0.5 h-4 w-4 text-moss" />
                          {item}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="soft-float rounded-md border border-ink/10 bg-ink p-4 text-white [animation-delay:1.1s]">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <ShieldCheck className="h-4 w-4 text-mint" />
                    Distribution Readiness
                  </div>
                  <p className="mt-4 font-display text-5xl font-semibold">76</p>
                  <p className="mt-1 text-sm text-white/70">out of 100</p>
                  <Progress value={76} className="mt-4 bg-white/20" />
                </div>
                <div className="rounded-md border border-[#b64b3b]/15 bg-[#fff7f1] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <Radar className="h-4 w-4 text-[#b64b3b]" />
                    Risk Radar
                  </div>
                  <p className="mt-2 text-sm leading-6 text-graphite/75">
                    Liquidity, compliance, and data reliability remain the main validation gaps.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
