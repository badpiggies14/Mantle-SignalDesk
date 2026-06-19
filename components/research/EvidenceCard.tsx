import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import type { EvidenceCardData } from "@/lib/types";
import { sourceTypeLabel } from "@/lib/utils";

export function EvidenceCard({ card }: { card: EvidenceCardData }) {
  const tone = card.confidence >= 78 ? "green" : card.confidence >= 62 ? "amber" : "red";

  return (
    <Card className="p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Badge tone={tone}>{sourceTypeLabel(card.sourceType)}</Badge>
          <h3 className="mt-3 text-lg font-semibold leading-6 text-ink">{card.claim}</h3>
        </div>
        <div className="min-w-24 text-left sm:text-right">
          <p className="font-display text-3xl font-semibold text-ink">{card.confidence}</p>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-graphite/60">confidence</p>
        </div>
      </div>

      <Progress value={card.confidence} tone={tone} className="mt-4" />
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-moss">Source</p>
          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
            {card.sourceName}
            <ExternalLink className="h-3.5 w-3.5 text-ink/50" aria-hidden="true" />
          </p>
          <p className="mt-2 text-sm leading-6 text-graphite/75">{card.summary}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-moss">Why it matters</p>
          <p className="mt-2 text-sm leading-6 text-graphite/75">{card.whyItMatters}</p>
          <p className="mt-3 rounded-md border border-[#c6922d]/20 bg-[#fff8df] p-3 text-sm leading-6 text-[#765300]">
            Risk: {card.risk}
          </p>
        </div>
      </div>
    </Card>
  );
}
