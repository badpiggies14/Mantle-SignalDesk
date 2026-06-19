import { Gauge } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import type { DistributionReadiness } from "@/lib/types";

const labels: Array<[keyof DistributionReadiness, string]> = [
  ["infrastructure", "Infrastructure"],
  ["agentCompatibility", "Agent compatibility"],
  ["dataAccess", "Data access"],
  ["trustLayer", "Trust layer"],
  ["liquidity", "Liquidity"],
  ["complianceFriction", "Compliance friction"]
];

function toneFor(value: number): "green" | "amber" | "red" {
  if (value >= 76) return "green";
  if (value >= 60) return "amber";
  return "red";
}

export function ReadinessScore({ score }: { score: DistributionReadiness }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-moss">
            <Gauge className="h-4 w-4" aria-hidden="true" />
            Distribution Readiness
          </div>
          <p className="mt-2 text-sm leading-6 text-graphite/75">
            A 0-100 snapshot of whether the thesis has the rails, data, trust, liquidity, and operating context needed
            for distribution.
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-5xl font-semibold text-ink">{score.overall}</p>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-graphite/60">overall</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {labels.map(([key, label]) => (
          <div key={key}>
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold text-ink">{label}</span>
              <span className="font-semibold text-graphite/70">{score[key]}%</span>
            </div>
            <Progress value={score[key]} tone={toneFor(score[key])} />
          </div>
        ))}
      </div>
    </Card>
  );
}
