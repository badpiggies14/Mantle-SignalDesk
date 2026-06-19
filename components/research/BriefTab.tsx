import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { ResearchOutput } from "@/lib/types";

export function BriefTab({ brief }: { brief: ResearchOutput }) {
  return (
    <div className="space-y-5">
      <Card className="p-5 md:p-6">
        <Badge tone="green">Executive brief</Badge>
        <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink">{brief.title}</h2>
        <p className="mt-4 text-base leading-8 text-graphite/75">{brief.executiveSummary}</p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1fr_0.82fr]">
        <Card className="p-5">
          <h3 className="text-lg font-semibold text-ink">Key claims</h3>
          <div className="mt-4 space-y-4">
            {brief.keyClaims.map((claim) => (
              <div key={claim.claim} className="border-t border-ink/10 pt-4 first:border-t-0 first:pt-0">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <Badge tone={claim.supportLevel === "strong" ? "green" : claim.supportLevel === "medium" ? "amber" : "red"}>
                    {claim.supportLevel} support
                  </Badge>
                  <span className="text-sm font-bold text-ink">{claim.confidence}% confidence</span>
                </div>
                <p className="mt-3 text-sm font-semibold leading-6 text-ink">{claim.claim}</p>
                <p className="mt-2 text-sm leading-6 text-graphite/75">{claim.whyItMatters}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-lg font-semibold text-ink">Counterarguments</h3>
          <ul className="mt-4 space-y-3">
            {brief.counterarguments.map((item) => (
              <li key={item} className="rounded-md border border-ink/10 bg-white/70 p-3 text-sm leading-6 text-graphite/75">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-md border border-moss/20 bg-moss/5 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-moss">Final conclusion</p>
            <p className="mt-2 text-sm leading-6 text-graphite/75">{brief.finalConclusion}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
